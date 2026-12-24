#!/usr/bin/env python3
"""Narrates a story for its "Watch" episode (watch-plan.md).

Reads   src/data/story-<id>.js          the shipped, tokenised text
        tools/watch_src/<id>.json       who speaks, pitch accent, pauses, sounds
Writes  assets/stories/<id>/narration.mp3
        src/data/watch-<id>.js          when every sentence and word is spoken

The voices are VOICEVOX. Nothing here runs in the app or in CI: the outputs
are committed, and this is only re-run when a story or its spec changes. See
watch-plan.md for how to fetch the engine, then:

    VOICEVOX_DIR=/path/to/voicevox python3 tools/build_watch_audio.py <id>...
    ... --draft <id>     print the engine's own guess at each line's pitch
                         accent, as a starting point for a new spec

The check that matters: every mora the engine is about to say is compared with
the story's own authored reading, word by word, and any disagreement stops the
build. A narrator who misreads a kanji would otherwise teach the mistake.
"""
import glob
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
RATE = 24000
SMALL = set('ァィゥェォャュョヮ')
VOWEL = {}
for row, v in (('アカサタナハマヤラワガザダバパァャヮ', 'a'), ('イキシチニヒミリギジヂビピィ', 'i'),
               ('ウクスツヌフムユルグズヅブプゥュヴ', 'u'), ('エケセテネヘメレゲゼデベペェ', 'e'),
               ('オコソトノホモヨロヲゴゾドボポォョ', 'o')):
    for ch in row:
        VOWEL[ch] = v
SAME = str.maketrans({'ヲ': 'オ', 'ヅ': 'ズ', 'ヂ': 'ジ'})


def load_story(story_id):
    text = (ROOT / f'src/data/story-{story_id}.js').read_text('utf8')
    return json.loads(re.search(r'export const STORY = (\{.*\});?\s*$', text, re.S).group(1).rstrip(';'))


def moras_of(kana):
    """Splits a reading into moras, in katakana: きゃく -> キャ, ク."""
    out = []
    for ch in kana:
        if 'ぁ' <= ch <= 'ゖ':
            ch = chr(ord(ch) + 0x60)
        if not ('ァ' <= ch <= 'ヺ' or ch == 'ー'):
            continue
        if ch in SMALL and out:
            out[-1] += ch
        else:
            out.append(ch)
    return out


def same_sound(written, spoken, previous, particle):
    """Whether a spoken mora is a correct reading of the written one."""
    written, spoken = written.translate(SAME), spoken.translate(SAME)
    if written == spoken:
        return True
    if particle and (written, spoken) in (('ハ', 'ワ'), ('ヘ', 'エ')):
        return True
    before = VOWEL.get(previous[-1]) if previous else None
    if written == 'ー':
        return len(spoken) == 1 and VOWEL.get(spoken) == before
    return (written, spoken, before) in (('ウ', 'オ', 'o'), ('イ', 'エ', 'e'))


def segments(tokens):
    """A sentence as [(is_speech, [token index, ...]), ...], cut at 「」."""
    out, quoted = [], False
    for i, tok in enumerate(tokens):
        if tok['s'] in '「」':
            quoted = tok['s'] == '「'
            out.append((quoted, []))
            continue
        if not out:
            out.append((False, []))
        out[-1][1].append(i)
    return [(q, idx) for q, idx in out if any(tokens[i]['pos'] != 'punct' for i in idx)]


# --- sound effects: a few soft synthesised noises, nothing sampled ---------

def tone(freq, dur, decay=6.0, gain=0.2):
    t = np.arange(int(dur * RATE)) / RATE
    f = np.broadcast_to(freq(t) if callable(freq) else freq, t.shape)
    env = np.exp(-decay * t) * np.minimum(1, t / 0.01) * np.minimum(1, (dur - t) / 0.03)
    return gain * env * np.sin(2 * np.pi * np.cumsum(f) / RATE)


def hiss(dur, smooth, gain, shape):
    rng = np.random.default_rng(7)
    raw = np.convolve(rng.normal(size=int(dur * RATE)), np.ones(smooth) / smooth, 'same')
    raw /= max(1e-6, np.abs(raw).max())
    return gain * raw * shape(np.linspace(0, 1, raw.size))


def chime(*notes):
    out = np.zeros(int((0.12 * len(notes) + 0.9) * RATE))
    for i, f in enumerate(notes):
        n = tone(f, 0.85, 5, 0.09) + tone(f * 2, 0.85, 8, 0.03)
        at = int(0.12 * i * RATE)
        out[at:at + n.size] += n
    return out


SOUNDS = {
    'ufo': lambda: tone(lambda t: 520 - 90 * t + 45 * np.sin(2 * np.pi * 6 * t), 2.6, 0.7, 0.07),
    'ufo-away': lambda: tone(lambda t: 300 + 190 * t + 45 * np.sin(2 * np.pi * 6 * t), 2.4, 0.7, 0.06),
    'pop': lambda: tone(lambda t: 420 + 900 * t, 0.16, 14, 0.14),
    'plop': lambda: tone(lambda t: 320 + 1500 * t, 0.2, 13, 0.24),
    'tock': lambda: tone(210, 0.12, 40, 0.3) + tone(640, 0.12, 60, 0.12),
    'pour': lambda: hiss(1.6, 5, 0.07, lambda x: np.sin(np.pi * x) ** 0.5 * (0.75 + 0.25 * np.sin(60 * x))),
    'lap': lambda: np.concatenate([np.pad(tone(lambda t: 700 + 1600 * t, 0.07, 20, 0.07), (0, 4300)) for _ in range(5)]),
    'chime': lambda: chime(784, 988, 1175, 1568),
    'soft': lambda: chime(1175, 784),
    'thud': lambda: tone(110, 0.25, 18, 0.35),
}


class Engine:
    def __init__(self, home):
        from voicevox_core.blocking import Onnxruntime, OpenJtalk, Synthesizer, VoiceModelFile
        find = lambda pattern: glob.glob(os.path.join(home, pattern), recursive=True)[0]
        self.syn = Synthesizer(Onnxruntime.load_once(filename=find('**/libvoicevox_onnxruntime.so*')),
                               OpenJtalk(find('**/open_jtalk_dic_utf_8-*')))
        self.names = {}
        for path in sorted(glob.glob(os.path.join(home, '*.vvm'))):
            with VoiceModelFile.open(path) as model:
                for meta in model.metas:
                    for style in meta.styles:
                        self.names[style.id] = meta.name
                self.syn.load_voice_model(model)

    def draft(self, text, style):
        return self.syn.create_audio_query(text, style).kana

    def speak(self, kana, voice, question):
        """-> (samples, [(mora text, start, end), ...]) for one stretch of speech."""
        q = self.syn.create_audio_query_from_kana(kana, voice['style'])
        q.speed_scale = voice.get('speed', 0.86)
        q.pitch_scale = voice.get('pitch', 0.0)
        q.intonation_scale = voice.get('intonation', 1.1)
        q.volume_scale = voice.get('volume', 1.0)
        q.pre_phoneme_length = q.post_phoneme_length = 0.08
        q.output_sampling_rate = RATE
        q.output_stereo = False
        wav = self.syn.synthesis(q, voice['style'], enable_interrogative_upspeak=question)
        with tempfile.NamedTemporaryFile(suffix='.wav') as f:
            f.write(wav)
            f.flush()
            with wave.open(f.name) as w:
                samples = np.frombuffer(w.readframes(w.getnframes()), '<i2') / 32768
        t, moras = q.pre_phoneme_length, []
        for phrase in q.accent_phrases:
            for m in phrase.moras:
                end = t + (m.consonant_length or 0) + m.vowel_length
                moras.append((m.text, t, end))
                t = end
            if phrase.pause_mora:
                # A plain dict when the query came from kana, an object otherwise.
                pause = phrase.pause_mora
                t += pause['vowel_length'] if isinstance(pause, dict) else pause.vowel_length
        return samples, [(m, a / q.speed_scale, b / q.speed_scale) for m, a, b in moras]


def match(tokens, idx, moras, where):
    """Gives each token its (start, end), or stops: the reading is wrong."""
    times, at, previous = {}, 0, ''
    for i in idx:
        tok = tokens[i]
        if tok['pos'] == 'punct':
            continue
        first = at
        for written in moras_of(tok['k']):
            spoken = moras[at][0] if at < len(moras) else '(nothing)'
            # wa/e also end words that are not tagged as particles: では, には.
            particle = tok['pos'] in ('part', 'aux', 'conj', 'int') and written in 'ハヘ'
            if not same_sound(written, spoken, previous, particle):
                raise SystemExit(f'{where}: {tok["s"]} is read {tok["k"]}, but the voice says '
                                 f'{"".join(m[0] for m in moras)} (at {spoken}, wanted {written})')
            previous = spoken
            at += 1
        times[i] = (moras[first][1], moras[at - 1][2])
    if at != len(moras):
        raise SystemExit(f'{where}: the voice says more than the text: {moras[at:]}')
    return times


def build(engine, story_id):
    story = load_story(story_id)
    spec = json.loads((ROOT / f'tools/watch_src/{story_id}.json').read_text('utf8'))
    track, clock = [], spec.get('lead', 1.5)
    out, used = [], set()
    for p, para in enumerate(story['body']):
        for s, sentence in enumerate(para):
            key, tokens = f'{p}:{s}', sentence['t']
            line = spec['lines'][key]
            segs = segments(tokens)
            if len(segs) != len(line['say']):
                raise SystemExit(f'{story_id} {key}: {len(segs)} stretches of speech, {len(line["say"])} in the spec')
            clock += line.get('before', 0)
            start, words, said = clock, {}, []
            for n, ((quoted, idx), kana) in enumerate(zip(segs, line['say'])):
                who = line['who'] if quoted else 'narrator'
                voice = spec['voices'][who]
                used.add(engine.names[voice['style']])
                samples, moras = engine.speak(kana, voice, quoted and kana.endswith('？'))
                if n:
                    clock += 0.12
                for i, (a, b) in match(tokens, idx, moras, f'{story_id} {key}').items():
                    words[i] = [round(clock + a, 2), round(clock + b, 2)]
                said.append([who, round(clock, 2), round(clock + samples.size / RATE, 2)])
                track.append((clock, samples))
                clock += samples.size / RATE
            for offset, name in line.get('sfx', []):
                track.append((start + offset, SOUNDS[name]()))
            out.append({'p': p, 's': s, 'start': round(start, 2), 'end': round(clock, 2),
                        'words': [words.get(i) for i in range(len(tokens))], 'said': said,
                        'sfx': [[name, round(start + offset, 2)] for offset, name in line.get('sfx', [])]})
            clock += line.get('after', 0.75)
    clock += spec.get('tail', 2.0)

    mix = np.zeros(int(clock * RATE) + RATE)
    for at, samples in track:
        i = int(at * RATE)
        mix[i:i + samples.size] += samples[:mix.size - i]
    mix = mix[:int(clock * RATE)]
    # One gain for the whole file, so quiet lines stay quieter than loud ones.
    mix *= 0.89 / np.abs(mix).max()
    dest = ROOT / f'assets/stories/{story_id}/narration.mp3'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(RATE), '-ac', '1', '-i', '-',
                    '-map_metadata', '-1', '-fflags', '+bitexact', '-b:a', '56k', str(dest)],
                   input=(mix * 32767).astype('<i2').tobytes(), check=True)
    digest = hashlib.sha256(dest.read_bytes()).hexdigest()[:16]
    manifest = (ROOT / 'src/data/story-manifest.js').read_text('utf8')
    stories = json.loads(re.search(r'export const STORIES = (\{.*\});', manifest, re.S).group(1))
    data = {
        'id': story_id,
        # The text this was recorded from. test/watch.js fails if the story moves on.
        'hash': stories[story_id]['hash'],
        'audio': f'assets/stories/{story_id}/narration.mp3?v={digest}',
        'duration': round(clock, 2),
        'credit': 'Voices: ' + ', '.join(f'VOICEVOX:{n}' for n in sorted(used)),
        'sentences': out,
    }
    (ROOT / f'src/data/watch-{story_id}.js').write_text(
        '// Generated by tools/build_watch_audio.py from tools/watch_src/. Do not edit.\n\n'
        f'export const WATCH = {json.dumps(data, ensure_ascii=False, separators=(",", ":"))};\n', 'utf8')
    print(f'{story_id}: {clock:.0f}s, {dest.stat().st_size // 1024} KB, {data["credit"]}')


def main():
    args = sys.argv[1:]
    engine = Engine(os.environ.get('VOICEVOX_DIR', 'tools/data_src/voicevox'))
    if args and args[0] == '--draft':
        for story_id in args[1:]:
            for p, para in enumerate(load_story(story_id)['body']):
                for s, sentence in enumerate(para):
                    tokens = sentence['t']
                    say = [engine.draft(''.join(tokens[i]['s'] for i in idx), 2) for _, idx in segments(tokens)]
                    print(f'{story_id} {p}:{s} {"".join(t["s"] for t in tokens)}\n    {json.dumps(say, ensure_ascii=False)}')
        return
    for story_id in args:
        build(engine, story_id)


if __name__ == '__main__':
    main()
