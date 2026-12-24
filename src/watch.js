// "Watch" — a story as a short animated episode, with the story's own
// tappable text as its subtitles. Design and reasoning: watch-plan.md.
//
// This module is the player: narration, clock, stage, transport buttons. It
// knows nothing about furigana, definitions or profiles. The subtitle line is
// painted by app.js with the same token code the reader uses, through the
// hooks passed to createWatch, so a word behaves the same in both places.
//
// The narration is the only clock. The picture is a pure function of its
// position (src/episodes/kit.js), so slowing down, seeking and replaying a
// line cannot let sound, picture and subtitle drift apart.

/** A subtitle appears a beat before its line is spoken. */
const LEAD_IN = 0.35;
export const SPEEDS = [1, 0.8, 0.6];

/** Which line is up at time `t`: the last whose subtitle has appeared. */
export function lineAt(sentences, t) {
  let found = 0;
  sentences.forEach((s, i) => { if (t >= s.start - LEAD_IN) found = i; });
  return found;
}

/** Which word is being spoken at `t`, as a token index, or -1 in a pause. */
export function wordAt(sentence, t) {
  return sentence.words.findIndex((w) => w && t >= w[0] && t < w[1]);
}

export function formatClock(seconds) {
  const whole = Math.max(0, Math.floor(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

/**
 * `ui` is the panel's elements; `hooks` is what app.js does with them:
 *   paintLine(sentence)  put this line's words in ui.line
 *   lineHeard(sentence)  a line was played through to its end
 *   willPlay()           playback is about to start (close the word card)
 */
export function createWatch({ watch, mount, ui, hooks }) {
  const { sentences, duration } = watch;
  const audio = new Audio();
  let blobUrl = null;
  let frame = 0;
  let line = -1;
  let word = -1;
  let speed = 1;
  let stopAt = null; // replaying one line: pause again at its end
  let eachLine = false;
  let dead = false;
  let wakeLock = null;
  // audio.currentTime moves in coarse steps on some phones. Between steps the
  // picture runs on the wall clock, never more than a moment ahead of it.
  let seen = 0;
  let seenAt = 0;

  ui.stage.querySelector('svg')?.remove();
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 640 440');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  ui.stage.prepend(svg);
  const draw = mount(svg, watch);

  function now() {
    const real = audio.currentTime;
    if (audio.paused || real !== seen) { seen = real; seenAt = performance.now(); return real; }
    return Math.min(duration, real + Math.min(0.25, ((performance.now() - seenAt) / 1000) * speed));
  }

  function paint() {
    const t = now();
    const at = lineAt(sentences, t);
    if (at !== line) {
      line = at;
      word = -1;
      hooks.paintLine(sentences[line]);
    }
    const spoken = wordAt(sentences[line], t);
    if (spoken !== word) {
      word = spoken;
      ui.line.querySelectorAll('.is-spoken').forEach((n) => n.classList.remove('is-spoken'));
      if (word >= 0) ui.line.querySelector(`[data-i="${word}"]`)?.classList.add('is-spoken');
    }
    // Before the first play, show the scene rather than the closed curtain.
    draw(t < 0.05 ? Math.min(sentences[0].start + 0.6, duration) : t);
    ui.seek.value = String(Math.round(t * 10));
    ui.seek.setAttribute('aria-valuetext', `${formatClock(t)} of ${formatClock(duration)}`);
    ui.clock.textContent = `${formatClock(t)} / ${formatClock(duration)}`;
    return t;
  }

  function tick() {
    if (dead) return;
    const before = line;
    const t = paint();
    if (before >= 0 && line === before + 1) hooks.lineHeard(sentences[before]);
    const limit = stopAt ?? (eachLine ? pauseLimit : null);
    if (limit !== null && t >= limit) { pause(); return; }
    frame = requestAnimationFrame(tick);
  }

  let pauseLimit = null;
  function armPause() {
    // The end of the line being played now, or of the next if this one is over.
    const t = audio.currentTime;
    const next = sentences.find((s) => t < s.end - 0.05);
    pauseLimit = next ? next.end + 0.15 : null;
  }

  function showState() {
    const playing = !audio.paused;
    ui.play.textContent = playing ? '❚❚' : '▶';
    ui.play.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    ui.bigPlay.hidden = playing;
    ui.stage.classList.toggle('is-playing', playing);
  }

  async function play() {
    if (!blobUrl || dead) return;
    hooks.willPlay();
    if (audio.ended || audio.currentTime >= duration - 0.3) audio.currentTime = 0;
    armPause();
    audio.playbackRate = speed;
    try {
      await audio.play();
    } catch {
      return; // refused by the browser, or paused again before it started
    }
    if (dead) { audio.pause(); return; }
    ui.ended.hidden = true;
    navigator.wakeLock?.request('screen').then((lock) => {
      if (audio.paused) lock.release(); else wakeLock = lock;
    }).catch(() => {});
  }
  function pause() {
    stopAt = null;
    audio.pause();
  }
  function seek(t) {
    stopAt = null;
    audio.currentTime = Math.max(0, Math.min(duration - 0.05, t));
    ui.ended.hidden = true;
    armPause();
    line = -1; // a seek is not "the line before was heard"
    paint();
  }
  function toLine(i) {
    const target = Math.max(0, Math.min(sentences.length - 1, i));
    seek(target === 0 ? 0 : sentences[target].start - 0.2);
  }
  function replayLine() {
    const s = sentences[line];
    seek(s.start - 0.1);
    play();
    stopAt = s.end + 0.15;
  }

  audio.addEventListener('play', () => { cancelAnimationFrame(frame); showState(); frame = requestAnimationFrame(tick); });
  audio.addEventListener('pause', () => {
    cancelAnimationFrame(frame);
    if (dead) return;
    wakeLock?.release().catch(() => {});
    wakeLock = null;
    showState();
    paint();
  });
  audio.addEventListener('ended', () => {
    if (dead) return;
    hooks.lineHeard(sentences[sentences.length - 1]);
    ui.ended.hidden = false;
  });

  ui.seek.max = String(Math.round(duration * 10));
  ui.seek.oninput = () => seek(Number(ui.seek.value) / 10);
  ui.play.onclick = () => (audio.paused ? play() : pause());
  ui.bigPlay.onclick = () => play();
  svg.addEventListener('click', () => (audio.paused ? play() : pause()));
  ui.prev.onclick = () => toLine(audio.currentTime > sentences[line].start + 1.2 ? line : line - 1);
  ui.next.onclick = () => toLine(line + 1);
  ui.replay.onclick = replayLine;
  ui.speed.onclick = () => {
    speed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
    seen = audio.currentTime;
    seenAt = performance.now();
    audio.playbackRate = speed;
    ui.speed.textContent = `${speed}×`;
  };
  ui.eachLine.onclick = () => {
    eachLine = !eachLine;
    ui.eachLine.setAttribute('aria-pressed', String(eachLine));
    ui.eachLine.classList.toggle('active', eachLine);
    armPause();
  };
  ui.speed.textContent = '1×';
  ui.eachLine.setAttribute('aria-pressed', 'false');
  ui.eachLine.classList.remove('active');
  ui.ended.hidden = true;
  ui.credit.textContent = `${watch.credit}. Animation original to Kanji Trail.`;

  // Fetched whole and played from memory. Handing <audio> the URL makes
  // Safari ask for byte ranges, which a service worker's cached copy cannot
  // answer, so an episode would stop working offline.
  async function load() {
    ui.status.hidden = false;
    ui.status.textContent = 'Loading the narration…';
    ui.bigPlay.disabled = true;
    ui.play.disabled = true;
    try {
      const response = await fetch(watch.audio);
      if (!response.ok) throw new Error(`narration: ${response.status}`);
      const blob = await response.blob();
      if (dead) return;
      blobUrl = URL.createObjectURL(blob);
      audio.src = blobUrl;
      ui.status.hidden = true;
      ui.bigPlay.disabled = false;
      ui.play.disabled = false;
    } catch {
      if (dead) return;
      ui.status.textContent = 'The narration could not be loaded. Check your connection, then open the episode again.';
    }
  }

  showState();
  paint();
  load();

  return {
    pause,
    /** Repaints the current line: a reading setting just changed. */
    refresh() { word = -1; hooks.paintLine(sentences[line]); paint(); },
    destroy() {
      dead = true;
      cancelAnimationFrame(frame);
      audio.pause();
      wakeLock?.release().catch(() => {});
      audio.removeAttribute('src');
      if (blobUrl) URL.revokeObjectURL(blobUrl);
      svg.remove();
    },
  };
}
