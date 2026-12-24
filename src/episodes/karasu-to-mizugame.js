// からすと水がめ — see kit.js for the one rule: draw(t) depends on t alone.
// The jar has a cutaway front, so a learner can watch 水が上がりました happen.
import {
  arc, box, bubble, cues, during, el, fade, group, keys, lerp, line, look, oval, path, place, ramp, scatter, shade, sparkles, sway,
} from './kit.js';

const JAR = 432; // the jar's centre line
const FLOOR = 392; // inside bottom of the jar
const RIM = 206;
const LEVELS = { low: 372, one: 358, top: 226 };

/** Side view, facing right; feet at (0, 0). */
function crow(parent) {
  const node = group(parent);
  const shadow = oval(node, 0, 1, 40, 5, '#4a3517', { opacity: 0.2 });
  const legs = line(node, 'M-6 -26 L-8 0 M-8 0 l10 1 M-8 0 l-7 1 M8 -26 L8 0 M8 0 l10 1 M8 0 l-7 1', '#3a3a44', 4);
  const bird = group(node);
  path(bird, 'M-34 -42 L-86 -22 L-80 -34 L-92 -36 L-78 -44 L-86 -52 L-32 -58 Z', '#20243a');
  path(bird, 'M-40 -44 Q-30 -20 6 -22 Q42 -26 38 -62 Q34 -88 8 -82 Q-20 -76 -40 -44 Z', '#2b3150');
  const wing = group(bird);
  path(wing, 'M12 -8 Q-10 -14 -30 0 Q-52 14 -66 14 L-54 20 L-62 28 L-44 28 L-46 36 Q-6 38 12 8 Z', '#3b4470');
  path(wing, 'M-2 4 Q-22 6 -40 18 M0 14 Q-16 16 -30 26', 'none', { stroke: '#2b3150', 'stroke-width': 3, 'stroke-linecap': 'round' });
  const neck = line(bird, '', '#2b3150', 34);
  const head = group(bird);
  const lower = path(head, 'M16 4 L52 9 Q34 16 14 13 Z', '#4a4a56');
  oval(head, 0, 0, 25, 23, '#2b3150');
  path(head, 'M-14 -18 L-22 -32 L-6 -24 L-6 -36 L6 -23 Z', '#2b3150');
  path(head, 'M15 -8 Q42 -8 56 8 L16 7 Z', '#5c5c68');
  const tongue = path(head, 'M18 8 Q36 9 40 16 Q28 16 18 11 Z', '#e8776f');
  const eye = group(head);
  oval(eye, 7, -5, 7.5, 8, '#fffdf4');
  oval(eye, 9, -4, 4, 4.8, '#1b1b22');
  oval(eye, 10.6, -6, 1.5, 1.6, '#fff');
  const lid = line(head, 'M0 -4 Q7 3 14 -4', '#0f1220', 2.6);
  oval(head, -2, 8, 5.5, 3.4, '#d9796d', { opacity: 0.45 });
  const stone = path(head, 'M44 4 Q46 -4 55 -3 Q65 -1 63 8 Q60 16 51 14 Q43 13 44 4 Z', '#9b948c', { stroke: '#77706a', 'stroke-width': 1.5 });
  return {
    node,
    pose(x, y, {
      flip = false, lean = 0, headX = 0, headY = 0, tilt = 0, open = 0, flap = 0, t = 0, shut = false, hop = 0, carry = false, scale = 1, tongueOut = 0,
    } = {}) {
      place(node, x, y - hop, { sx: flip ? -scale : scale, sy: scale });
      place(shadow, 0, hop / scale);
      fade(shadow, y > 380 ? 0.2 * Math.max(0, 1 - hop / 90) : 0);
      fade(legs, 1);
      bird.setAttribute('transform', `rotate(${lean.toFixed(2)} 0 -26)`);
      const hx = 34 + headX;
      const hy = -96 + headY + sway(t, 2.2) * 1.2;
      neck.setAttribute('d', `M16 -64 Q${(16 + hx) / 2 + 6} ${(-64 + hy) / 2 - 4} ${hx} ${hy + 4}`);
      place(head, hx, hy, { r: tilt });
      place(lower, 0, 0, { r: open * 20 });
      fade(tongue, tongueOut);
      place(wing, 10, -62, { r: flap * 105 - 4, sx: 1, sy: 1 - flap * 0.2 });
      const closed = shut || (t + 0.4) % 3.3 < 0.12;
      fade(eye, closed ? 0 : 1);
      fade(lid, closed ? 1 : 0);
      fade(stone, carry ? 1 : 0);
    },
  };
}

const STONES = [[176, 414, 11], [204, 402, 9], [232, 420, 12], [150, 400, 9], [262, 406, 10], [122, 418, 11], [292, 422, 10], [96, 404, 9]];

export function mount(svg, watch) {
  const cue = cues(watch);
  const c = Object.fromEntries(watch.sentences.map((s) => [`c${s.p}${s.s}`, cue(`${s.p}:${s.s}`)]));
  const root = group(svg);

  box(root, 0, 0, 640, 440, shade(root, '#8fcbe0', '#c9e6e3', '#fbe9bd'));
  const rays = group(root);
  for (let i = 0; i < 12; i += 1) path(rays, 'M-5 -50 L0 -72 L5 -50 Z', '#ffd257', { transform: `rotate(${i * 30})` });
  const sun = oval(root, 118, 84, 38, 38, '#ffc93c');
  const cloud = group(root);
  oval(cloud, 0, 0, 46, 15, '#fdf9ec'); oval(cloud, -18, -9, 22, 15, '#fdf9ec'); oval(cloud, 13, -14, 27, 19, '#fdf9ec');
  path(root, 'M0 270 Q110 190 220 248 Q330 176 450 240 Q560 198 640 250 V330 H0 Z', '#a9c6b4');
  path(root, 'M0 300 Q160 238 330 284 Q500 244 640 288 V350 H0 Z', '#8db48a');
  scatter(26, 9, (r, i) => { const x = (i % 13) * 54 - 24; const y = i < 13 ? 276 : 300; box(root, x + (i < 13 ? 0 : 25), y, 50, 22, ['#e6d3ac', '#d8c194', '#dfcaa0'][Math.floor(r() * 3)], { rx: 7, stroke: '#bfa577', 'stroke-width': 1.5 }); });
  path(root, 'M0 326 Q320 312 640 326 V440 H0 Z', shade(root, '#ecd29a', '#d9b46f'));
  scatter(26, 3, (r) => { const x = r() * 640; const y = 344 + r() * 90; line(root, `M${x} ${y} l-3 -8 M${x} ${y} l3 -9`, '#b99a4e', 1.8, { opacity: 0.6 }); });
  // An olive tree frames the right.
  path(root, 'M596 340 Q606 240 576 170 L604 160 Q612 210 640 220 V340 Z', '#8a6848');
  [[566, 134, 46], [614, 112, 50], [632, 168, 40], [586, 88, 36]].forEach(([x, y, r]) => oval(root, x, y, r, r * 0.72, '#7ba468'));
  [[556, 128], [606, 98], [628, 150], [590, 142]].forEach(([x, y]) => oval(root, x, y, 22, 13, '#92b97b'));
  const haze = [0, 1, 2].map((i) => line(root, `M${60 + i * 90} 330 q8 -14 0 -28 q-8 -14 0 -28`, '#fff6d6', 5, { opacity: 0.4 }));

  const stones = STONES.map(([x, y, r]) => { const n = group(root); path(n, `M${-r} 2 Q${-r} ${-r * 0.9} 0 ${-r} Q${r} ${-r * 0.8} ${r} 2 Q${r * 0.6} ${r * 0.7} ${-r * 0.4} ${r * 0.6} Z`, '#9b948c', { stroke: '#77706a', 'stroke-width': 1.5 }); path(n, `M${-r * 0.5} ${-r * 0.4} Q0 ${-r * 0.8} ${r * 0.4} ${-r * 0.5}`, 'none', { stroke: '#c0b9b0', 'stroke-width': 2, 'stroke-linecap': 'round' }); return { n, x, y }; });

  const jar = group(root);
  oval(jar, JAR, 410, 84, 9, '#4a3517', { opacity: 0.22 });
  line(jar, `M${JAR + 40} 226 Q${JAR + 96} 226 ${JAR + 78} 292`, '#b4532d', 13);
  const OUTLINE = `M${JAR - 40} ${RIM} H${JAR + 40} L${JAR + 34} 238 Q${JAR + 90} 270 ${JAR + 78} 334 Q${JAR + 70} 388 ${JAR + 42} 408 H${JAR - 42} Q${JAR - 70} 388 ${JAR - 78} 334 Q${JAR - 90} 270 ${JAR - 34} 238 Z`;
  path(jar, OUTLINE, '#cf6c3c');
  path(jar, `M${JAR - 34} 238 Q${JAR - 90} 270 ${JAR - 78} 334 Q${JAR - 70} 388 ${JAR - 42} 408 H${JAR - 24} Q${JAR - 62} 350 ${JAR - 54} 300 Q${JAR - 50} 262 ${JAR - 22} 238 Z`, '#e58a56');
  line(jar, `M${JAR - 83} 288 Q${JAR} 304 ${JAR + 83} 288`, '#a94d29', 5);
  // The cutaway: same silhouette, a little smaller, showing the inside.
  const INSIDE = `M${JAR - 28} ${RIM + 4} H${JAR + 28} L${JAR + 23} 244 Q${JAR + 74} 274 ${JAR + 64} 332 Q${JAR + 58} 378 ${JAR + 36} ${FLOOR} H${JAR - 36} Q${JAR - 58} 378 ${JAR - 64} 332 Q${JAR - 74} 274 ${JAR - 23} 244 Z`;
  const clip = el(root, 'clipPath', { id: 'watch-jar' });
  path(clip, INSIDE, '#000');
  const inside = group(jar, { 'clip-path': 'url(#watch-jar)' });
  path(inside, INSIDE, '#7a3a20');
  const water = path(inside, '', '#7cc4de', { opacity: 0.92 });
  const surface = line(inside, '', '#d9f3fa', 4);
  const pile = [[-22, 384], [16, 386], [-4, 372], [34, 376], [-40, 376], [6, 356], [-26, 358], [30, 354]].map(([x, y]) => oval(inside, JAR + x, y, 15, 11, '#9b948c', { stroke: '#77706a', 'stroke-width': 1.5 }));
  const dropping = oval(inside, JAR, 0, 11, 9, '#9b948c', { stroke: '#77706a', 'stroke-width': 1.5 });
  const cutEdge = path(jar, INSIDE, 'none', { stroke: '#8f4324', 'stroke-width': 3 });
  const rim = oval(jar, JAR, RIM, 44, 10, '#a94d29');
  const mouth = oval(jar, JAR, RIM, 34, 6.5, '#5c2a17');
  const splash = [-1, 0, 1].map((side) => line(root, `M${JAR + side * 12} 0 q${side * 12} -20 ${side * 22} -6`, '#a8e0f0', 4));

  const bird = crow(root);
  const wish = bubble(root, 60, 56);
  path(wish.inside, 'M0 -20 Q16 2 0 16 Q-16 2 0 -20 Z', '#5fb4d6');
  const drops = [0, 1].map(() => path(root, 'M0 -7 Q6 2 0 6 Q-6 2 0 -7 Z', '#5fb4d6'));
  const shine = sparkles(root, 8, 58);
  const notes = [0, 1, 2].map(() => path(root, 'M0 4 C-12 -6 -6 -14 0 -7 C6 -14 12 -6 0 4 Z', '#e0685c'));
  const curtain = box(svg, 0, 0, 640, 440, '#fff3d0');

  const first = c.c31.sfx.plop;
  const plops = [first, ...c.c33.hits];
  const PERCH = [JAR - 37, RIM - 3]; // feet on the rim, head over the opening

  return function draw(t) {
    fade(curtain, Math.max(1 - ramp(t, 0.1, 1.1), ramp(t, watch.duration - 0.9, watch.duration - 0.1)));
    look(root,
      keys(t, [0, 168], [c.c01.end + 0.2, 168], [c.c10.start + 1.2, 400], [c.c10.end, 360], [c.c11.start + 0.4, 420], [c.c12.end, 410], [c.c20.start, 380], [c.c22.end, 380], [c.c30.start + 0.6, 240], [c.c30.end, 240], [c.c31.start + 1, 320], [first, 420], [c.c32.end, 420], [c.c33.start + 0.8, 380], [c.c34.start, 400], [c.c41.start, 380]),
      keys(t, [0, 116], [2.6, 116], [c.c00.end - 0.6, 310], [c.c01.end, 310], [c.c10.start + 1.2, 250], [c.c11.start + 0.4, 236], [c.c12.end, 236], [c.c20.start, 260], [c.c30.start + 0.6, 340], [c.c30.end, 340], [first, 236], [c.c41.start, 230]),
      keys(t, [0, 1.9], [c.c01.end + 0.2, 1.9], [c.c10.start + 1.2, 1.15], [c.c11.start + 0.4, 1.18], [c.c12.end, 1.22], [c.c20.start, 1.25], [c.c22.end, 1.3], [c.c30.start + 0.6, 1.6], [c.c30.end, 1.6], [c.c31.start + 1, 1.1], [first, 1.2], [c.c33.start + 0.8, 1.14], [c.c34.start, 1.18], [c.c40.end, 1.22], [c.c41.end, 1.2]));
    place(rays, 118, 84, { r: t * 7, sx: 1 + sway(t, 2.6) * 0.04 });
    sun.setAttribute('rx', 38 + sway(t, 2.6)); sun.setAttribute('ry', 38 + sway(t, 2.6));
    place(cloud, 330 + t * 1.6, 82);
    haze.forEach((h, i) => { fade(h, 0.4 * Math.abs(sway(t, 3, i * 0.21)) * (1 - ramp(t, c.c10.start, c.c10.end))); h.setAttribute('transform', `translate(${(sway(t, 1.9, i * 0.3) * 4).toFixed(2)} 0)`); });

    // --- The jar: when it opens up, how full it is, what has fallen in.
    const seen = ramp(t, c.c11.start, c.c11.start + 0.9);
    fade(inside, seen);
    fade(cutEdge, seen);
    fade(rim, 1); fade(mouth, 1);
    const sunk = plops.filter((at) => t >= at + 0.35).length;
    const many = plops.slice(1);
    let level = lerp(LEVELS.low, LEVELS.one, ramp(t, first + 0.35, c.c32.end));
    many.forEach((at, i) => { level -= ((LEVELS.one - 258) / many.length) * ramp(t, at + 0.35, at + 0.9 + i * 0.01); });
    level = lerp(level, LEVELS.top, ramp(t, c.c34.start, c.c34.sfx.chime + 0.3));
    level += 34 * ramp(t, c.c40.start + 0.8, c.c40.end + 1);
    const wave = sway(t, 1.1) * (1.4 + 4 * plops.reduce((m, at) => Math.max(m, during(t, at + 0.3, at + 0.5, 0.4)), 0));
    water.setAttribute('d', `M${JAR - 90} ${level} Q${JAR - 45} ${level - wave * 2} ${JAR} ${level} T${JAR + 90} ${level} V420 H${JAR - 90} Z`);
    surface.setAttribute('d', `M${JAR - 90} ${level} Q${JAR - 45} ${level - wave * 2} ${JAR} ${level} T${JAR + 90} ${level}`);
    pile.forEach((s, i) => fade(s, i < sunk ? 1 : 0));
    const falling = plops.find((at) => t >= at - 0.25 && t < at + 0.35);
    fade(dropping, falling === undefined ? 0 : 1);
    if (falling !== undefined) dropping.setAttribute('cy', lerp(RIM - 6, 372 - 3 * sunk, ((t - falling + 0.25) / 0.6) ** 2));
    const hit = plops.reduce((m, at) => Math.max(m, arc(t, at + 0.02, at + 0.5)), 0);
    splash.forEach((s, i) => { fade(s, seen * hit); s.setAttribute('transform', `translate(0 ${(level - 4 - hit * (i === 1 ? 14 : 8)).toFixed(2)})`); });
    const nudge = c.c20.hits.reduce((m, at) => Math.max(m, arc(t, at, at + 0.3)), 0);
    place(jar, nudge * 1.6 * sway(t, 0.09), 0);

    // --- Stones leave the ground one at a time.
    const gone = (i) => (i === 0 ? c.c31.start + 0.5 : i < plops.length ? many[i - 1] - 0.62 : Infinity);
    const glint = during(t, c.c30.start + 1.2, c.c30.end + 0.8, 0.3);
    stones.forEach(({ n, x, y }, i) => { fade(n, t < gone(i) ? 1 : 0); place(n, x, y - glint * 3 * Math.abs(sway(t, 0.8, i * 0.17)), { sx: 1 + glint * 0.12 }); });

    // --- The crow.
    const pose = { t };
    let x; let y;
    if (t < c.c10.start) {
      const pant = during(t, 0, c.c01.start - 0.2, 0.3);
      const search = during(t, c.c01.start, c.c01.end + 1, 0.3);
      x = keys(t, [c.c01.start, 176], [c.c01.start + 0.9, 176], [c.c01.start + 2.6, 224]);
      y = 398;
      Object.assign(pose, {
        open: pant * (0.6 + 0.4 * sway(t, 0.5)), tongueOut: pant, headY: 10 * pant - search * 6, tilt: 8 * pant + search * 10 * sway(t, 1.6), flip: search > 0.5 && sway(t, 2.6) < -0.2, hop: t > c.c01.start + 0.9 && t < c.c01.start + 2.6 ? Math.abs(sway(t, 0.8)) * 16 : 0,
      });
    } else if (t < c.c20.start - 0.9) {
      // Sees the jar, hops over, flutters up to the rim.
      const over = ramp(t, c.c10.start + 0.8, c.c10.end);
      const up = ramp(t, c.c10.end + 0.1, c.c11.start + 0.6);
      const down = ramp(t, c.c12.end + 0.1, c.c20.start - 0.9);
      const dip = during(t, c.c12.start + 0.7, c.c12.end - 0.2, 0.6);
      x = lerp(lerp(lerp(224, 300, over), PERCH[0], up), 292, down);
      y = lerp(lerp(398, PERCH[1], up), 398, down);
      const wings = Math.max(arc(t, c.c10.end + 0.1, c.c11.start + 0.6), arc(t, c.c12.end + 0.1, c.c20.start - 0.9));
      Object.assign(pose, {
        hop: over > 0 && over < 1 ? Math.abs(sway(t, 0.8)) * 18 : 0,
        flap: wings * (0.5 + 0.5 * sway(t, 0.24)),
        lean: dip * 16,
        headX: during(t, c.c11.start + 0.6, c.c12.end) * -4 - dip * 8,
        headY: during(t, c.c11.start + 0.6, c.c12.end) * 10 + dip * (30 + 5 * sway(t, 0.7)),
        tilt: during(t, c.c11.start + 0.6, c.c12.end) * 46 + dip * 24,
        open: dip * 0.4 * Math.abs(sway(t, 0.7)),
        scale: 1,
      });
    } else if (t < c.c31.start - 0.2) {
      // Pushes. Nothing. Pushes. Nothing.
      const push = c.c20.hits.reduce((m, at) => Math.max(m, during(t, at - 0.25, at + 0.25, 0.25)), 0);
      const strain = during(t, c.c21.start, c.c22.end - 0.6, 0.4);
      const tired = during(t, c.c22.end - 0.4, c.c30.start, 0.4);
      const spots = ramp(t, c.c30.start + 0.3, c.c30.start + 1.4);
      x = lerp(292 + push * 14 + strain * (12 + 2 * sway(t, 0.12)), 214, spots);
      y = 398;
      Object.assign(pose, {
        lean: push * 18 + strain * 22,
        shut: strain > 0.5 || tired > 0.4,
        flap: strain * 0.25 * Math.abs(sway(t, 0.3)),
        headY: tired * 16 + spots * 26,
        tilt: tired * 14 + spots * 24,
        open: tired * 0.7,
        tongueOut: tired,
        flip: spots > 0.4,
        hop: spots > 0.02 && spots < 0.98 ? Math.abs(sway(t, 0.7)) * 14 : 0,
      });
    } else if (t < c.c34.start) {
      // Stone by stone. Between drops the crow dips out of frame and back.
      const at = plops.find((p) => t < p + 0.1);
      if (at === first) {
        const pick = ramp(t, c.c31.start - 0.2, c.c31.start + 0.5);
        const fly = ramp(t, c.c31.start + 0.7, first - 0.7);
        x = lerp(lerp(214, 150, pick), PERCH[0], fly);
        y = lerp(398, PERCH[1], fly) - arc(t, c.c31.start + 0.7, first - 0.7) * 46;
        Object.assign(pose, { flap: arc(t, c.c31.start + 0.7, first - 0.7) ** 0.5 * (0.5 + 0.5 * sway(t, 0.24)), headY: 40 * during(t, c.c31.start, c.c31.start + 0.6, 0.25), tilt: 30 * during(t, c.c31.start, c.c31.start + 0.6, 0.25) + fly * 52, headX: fly * -14, carry: t > c.c31.start + 0.5 && t < first - 0.25 });
      } else if (at !== undefined && t > many[0] - 0.7) {
        const p = ramp(t, at - 0.62, at - 0.22);
        const swoop = Math.sin(Math.PI * p);
        x = PERCH[0] - 34 * (1 - p);
        y = PERCH[1] - 6 + 30 * (1 - p) - swoop * 12;
        Object.assign(pose, { flap: 0.35 + 0.35 * sway(t, 0.2), headX: -14, tilt: 52, headY: 6, carry: t < at - 0.25 });
      } else {
        const joy = during(t, c.c32.start, c.c32.end, 0.4);
        [x, y] = PERCH;
        Object.assign(pose, { headX: -8, headY: 8 + 4 * sway(t, 1.3), tilt: 46, open: joy * 0.3, flap: joy * 0.3 * Math.abs(sway(t, 0.5)) });
      }
    } else {
      const drink = during(t, c.c40.start + 0.7, c.c40.end + 0.9, 0.45);
      const off = ramp(t, c.c41.start - 0.6, c.c41.start + 0.6);
      const glee = ramp(t, c.c41.start, c.c41.start + 0.8);
      x = lerp(PERCH[0], 284, off);
      y = lerp(PERCH[1], 398, off);
      Object.assign(pose, {
        lean: drink * 14,
        headX: lerp(-8, 0, off) - drink * 4,
        headY: (1 - off) * 6 + drink * (28 + 5 * sway(t, 0.42)),
        tilt: lerp(46, 0, off) + drink * 24 - glee * 10,
        shut: (drink > 0.6) || (glee > 0.5 && sway(t, 1.7) > 0),
        open: glee * 0.5 * Math.abs(sway(t, 0.6)),
        flap: Math.max(glee * (0.5 + 0.5 * sway(t, 0.45)), arc(t, c.c41.start - 0.6, c.c41.start + 0.6) * (0.5 + 0.5 * sway(t, 0.24))),
        hop: glee * Math.abs(sway(t, 0.9)) * 26,
      });
    }
    bird.pose(x, y, pose);
    const sweat = 1 - ramp(t, c.c10.start - 0.5, c.c10.start);
    drops.forEach((d, i) => { const p = (t * 0.7 + i * 0.5) % 1; fade(d, sweat * Math.sin(Math.PI * p)); place(d, x + (i ? 8 : -2), y - 118 + p * 30, { sx: 0.8 }); });
    wish.pose(x + 46, y - 128, during(t, c.c00.start + 2, c.c01.start + 1.6, 0.3));
    shine.pose(JAR, RIM, t, during(t, c.c34.sfx.chime, c.c34.end + 0.8, 0.4));
    notes.forEach((n, i) => { const p = (t * 0.55 + i / 3) % 1; fade(n, ramp(t, c.c41.start + 0.4, c.c41.start + 1) * Math.sin(Math.PI * p)); place(n, x + 30 + i * 18, y - 130 - p * 46, { sx: 1.1 }); });
  };
}
