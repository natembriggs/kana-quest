// Episodes (watch-plan.md): the player's timing rules, and the contract
// between each story, its narration timings and its animation.
import { STORIES } from '../src/data/story-manifest.js';
import { lineAt, wordAt, formatClock } from '../src/watch.js';
import { STORY as alien } from '../src/data/story-uchuujin-to-neko.js';
import { STORY as cup } from '../src/data/story-akai-kappu.js';
import { STORY as crow } from '../src/data/story-karasu-to-mizugame.js';
import { WATCH as alienWatch } from '../src/data/watch-uchuujin-to-neko.js';
import { WATCH as cupWatch } from '../src/data/watch-akai-kappu.js';
import { WATCH as crowWatch } from '../src/data/watch-karasu-to-mizugame.js';
import { mount as alienMount } from '../src/episodes/uchuujin-to-neko.js';
import { mount as cupMount } from '../src/episodes/akai-kappu.js';
import { mount as crowMount } from '../src/episodes/karasu-to-mizugame.js';

let failures = 0;
function check(name, condition, detail = '') {
  print(`${condition ? 'ok   ' : 'FAIL '} ${name}${condition || !detail ? '' : ` — ${detail}`}`);
  if (!condition) failures += 1;
}

// --- Timing rules ---------------------------------------------------------
const lines = [
  { start: 2, end: 4, words: [[2.1, 2.5], null, [2.6, 3.9]] },
  { start: 6, end: 8, words: [[6, 8]] },
];
check('the first line is up before anything is said', lineAt(lines, 0) === 0);
check('a line stays up through the pause after it', lineAt(lines, 5.5) === 0);
check('the next line appears just before it is spoken', lineAt(lines, 5.7) === 1);
check('the spoken word is found by time', wordAt(lines[0], 2.7) === 2);
check('no word is lit in a pause', wordAt(lines[0], 2.55) === -1);
check('the clock reads in minutes', formatClock(68.9) === '1:08');

// --- A recording stub for SVG: enough to run every frame of an episode, and
// --- to notice a number that went wrong on the way.
const bad = [];
class Node {
  constructor(tag) { this.tag = tag; this.attrs = new Map(); this.children = []; }

  setAttribute(k, v) {
    if (/NaN|undefined|Infinity/.test(String(v))) bad.push(`${this.tag}.${k}=${v}`);
    this.attrs.set(k, String(v));
  }

  getAttribute(k) { return this.attrs.has(k) ? this.attrs.get(k) : null; }

  removeAttribute(k) { this.attrs.delete(k); }

  appendChild(n) { this.children.push(n); return n; }

  // What is actually on screen: a hidden part may keep whatever it last had.
  snapshot() { return this.attrs.get('display') === 'none' ? '' : `${this.tag}${JSON.stringify([...this.attrs].sort())}${this.children.map((c) => c.snapshot()).join('')}`; }
}
globalThis.document = { createElementNS: (ns, tag) => new Node(tag) };

const episodes = [[alien, alienWatch, alienMount], [cup, cupWatch, cupMount], [crow, crowWatch, crowMount]];
check('the library offers exactly the episodes that exist',
  Object.keys(STORIES).filter((id) => STORIES[id].watch).sort().join() === episodes.map(([s]) => s.id).sort().join());

episodes.forEach(([story, watch, mount]) => {
  const { id } = story;
  // Narration is recorded from the text. If the text moves on, the voice
  // would say one thing while the subtitle shows another.
  check(`${id}: narration was recorded from the current text`, watch.hash === STORIES[id].hash,
    'rebuild with tools/build_watch_audio.py');
  const flat = story.body.flatMap((para, p) => para.map((sentence, s) => ({ p, s, sentence })));
  check(`${id}: every sentence is narrated, in order`,
    flat.map(({ p, s }) => `${p}:${s}`).join() === watch.sentences.map(({ p, s }) => `${p}:${s}`).join());
  check(`${id}: every word has a moment, and punctuation has none`,
    flat.every(({ sentence }, n) => sentence.t.every((tok, i) => !!watch.sentences[n].words[i] === (tok.pos !== 'punct'))));
  let clock = 0;
  const ordered = watch.sentences.every((line) => {
    const words = line.words.filter(Boolean);
    const ok = line.start >= clock && words[0][0] >= line.start && words.every(([a, b], i) => a < b && (!i || a >= words[i - 1][1] - 0.011))
      && words[words.length - 1][1] <= line.end + 0.011;
    clock = line.end;
    return ok;
  });
  check(`${id}: times run forwards and stay inside their line`, ordered && clock < watch.duration);
  check(`${id}: every voice is credited`, /VOICEVOX:/.test(watch.credit));
  check(`${id}: the narration URL is versioned by content`,
    /^assets\/stories\/[a-z-]+\/narration\.mp3\?v=[a-f0-9]{16}$/.test(watch.audio));

  bad.length = 0;
  const svg = new Node('svg');
  const draw = mount(svg, watch);
  for (let t = 0; t <= watch.duration; t += 0.1) draw(t);
  check(`${id}: every frame draws with real numbers`, bad.length === 0, bad.slice(0, 3).join('; '));
  // The one rule in kit.js: arriving at a moment by seeking backwards gives
  // the same picture as arriving at it any other way.
  const strip = (n) => n.snapshot().replace(/watch-shade-\d+/g, 'shade');
  const drift = watch.sentences.map((l) => (l.start + l.end) / 2).filter((t) => {
    draw(watch.duration); draw(t);
    const other = new Node('svg');
    mount(other, watch)(t);
    return strip(svg) !== strip(other);
  });
  check(`${id}: a frame depends on its time alone`, drift.length === 0, `differs at ${drift.map((t) => t.toFixed(1)).join(', ')}`);
});

print(failures ? `\n${failures} watch check(s) failed` : '\nall watch tests passed');
if (failures) throw new Error('watch tests failed');
