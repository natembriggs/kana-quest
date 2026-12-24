# Watch: stories as animated episodes

**Status: live** — three level 1 stories (2026-12-24).

A story can have an *episode*: an animated picture, a spoken narration, and
the story's own sentences as subtitles. It opens inside the reader, from the
Watch shelf in Stories or the "Watch this story" button above the text.

## Why it is built this way

- **The subtitle is the reader's own text.** `paintWatchLine()` in `src/app.js`
  draws each line with the same functions as a paragraph, so script stage,
  furigana, the definition card and every detail page behave identically.
  Tapping a word pauses. It never hides that word's furigana: someone who
  taps mid-episode is asking, not claiming to know it.
- **No video files.** A frame is drawn from the time by an SVG puppet scene
  (`src/episodes/`), so an episode costs its narration (about 400 KB) and
  stays sharp at any size. Subtitles burned into a video could not be tapped.
- **The narration is the only clock.** Every frame is a pure function of the
  audio's current time. Seeking, slow playback and replaying a line need no
  code of their own, and the picture cannot drift from the voice.
- **Nothing is scored.** A line heard to its end counts as an exposure, on
  the same once-per-word-per-opening rule as reading (`stories-plan.md` §6.3).
- **The whole mp3 is fetched, then played from a blob URL.** Safari asks for
  audio in byte ranges, which the service worker's cache cannot answer. This
  is also what makes a watched episode work offline until the next release
  clears the cache (review item S2).

## Files

| File | What it is |
|---|---|
| `src/watch.js` | The player: clock, line and word lookup, controls |
| `src/episodes/kit.js` | Drawing helpers and the shared puppets (person, cat) |
| `src/episodes/<id>.js` | One episode: `mount(svg, watch)` returns `draw(t)` |
| `src/data/watch-<id>.js` | Generated: when each sentence and word is spoken |
| `assets/stories/<id>/narration.mp3` | Generated narration |
| `tools/watch_src/<id>.json` | Voices, pitch accents, pauses, sounds |
| `tools/build_watch_audio.py` | Builds the two generated files |
| `test/watch.js` | Timing, coverage, credits, and that every frame draws |

`test/watch.js` compares the story's hash with the one the narration was built
from: editing a narrated story fails the suite until it is narrated again.

## Adding an episode

1. Write `tools/watch_src/<id>.json`. `--draft <id>` prints the engine's guess
   at each line. `'` follows the accented mora, `_` marks a devoiced vowel,
   `/` separates accent phrases. Check every accent; the guesses are often
   wrong.
2. Build the narration (below).
3. Draw `src/episodes/<id>.js`, timing actions from the `said` times of the
   words that name them.
4. Add the id to `episodes` in `tools/build_story_data.mjs` and rebuild.

## The narration

The voices are [VOICEVOX](https://voicevox.hiroshiba.jp/), run offline on the
author's machine. Neither the app nor CI ever contacts it. Into one directory
(the version used was 0.16.1), put:

- the `voicevox_core` wheel for your platform, from the
  `VOICEVOX/voicevox_core` releases, installed in a virtualenv with `numpy`;
- the voice files `0.vvm`, `3.vvm`, `4.vvm`, `5.vvm`, `9.vvm` from the
  `VOICEVOX/voicevox_vvm` releases;
- `voicevox_onnxruntime` 1.17.3 from the `VOICEVOX/onnxruntime-builder`
  releases, unpacked;
- the `open_jtalk_dic_utf_8-1.11` dictionary, unpacked.

`ffmpeg` is needed too. Then:

    VOICEVOX_DIR=/path/to/that python3 tools/build_watch_audio.py <id>

The build stops if the engine is about to say anything other than the story's
authored reading, mora by mora.

**Terms.** Generated audio may be used and redistributed with a credit naming
each voice, e.g. "VOICEVOX:四国めたん". The credit is generated into the data
and shown under every episode; do not remove it. Each character has its own
terms, and some ask for more than a credit, so read them before using a new
voice. Voices in use: 四国めたん, ずんだもん, 春日部つむぎ, 波音リツ, 玄野武宏,
白上虎太郎.

**Known limit.** Readings are checked by the build. Pitch accents were set by
hand from knowledge and nobody has yet reviewed them by ear. A fluent
listener should, before many more stories are narrated.
