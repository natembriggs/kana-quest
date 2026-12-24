// The puppet theatre behind "Watch" episodes (watch-plan.md): SVG helpers,
// timing helpers, and the characters more than one episode uses.
//
// One rule holds everything together: a frame is a PURE FUNCTION OF TIME.
// An episode's draw(t) sets every moving part from `t` alone and remembers
// nothing between calls, so seeking, replaying a sentence and half-speed
// narration all work without any code of their own — and a test can draw any
// moment of an episode by asking for it.

const NS = 'http://www.w3.org/2000/svg';

export function el(parent, tag, attrs = {}) {
  const node = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
  parent.appendChild(node);
  return node;
}
export const group = (parent, attrs) => el(parent, 'g', attrs);
export const path = (parent, d, fill, extra = {}) => el(parent, 'path', { d, fill, ...extra });
export const line = (parent, d, stroke, width, extra = {}) => el(parent, 'path', {
  d, fill: 'none', stroke, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra,
});
export const oval = (parent, cx, cy, rx, ry, fill, extra = {}) => el(parent, 'ellipse', { cx, cy, rx, ry, fill, ...extra });
export const box = (parent, x, y, width, height, fill, extra = {}) => el(parent, 'rect', { x, y, width, height, fill, ...extra });

/** A top-to-bottom gradient; returns the fill value to use. */
let gradients = 0;
export function shade(parent, ...stops) {
  gradients += 1;
  const id = `watch-shade-${gradients}`;
  const grad = el(parent, 'linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 });
  stops.forEach((color, i) => el(grad, 'stop', { offset: i / (stops.length - 1), 'stop-color': color }));
  return `url(#${id})`;
}

export function place(node, x = 0, y = 0, { r = 0, sx = 1, sy = sx } = {}) {
  node.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})`);
}
/** 0 hides a node outright, so an invisible part costs nothing to paint. */
export function fade(node, opacity) {
  if (opacity <= 0.001) { node.setAttribute('display', 'none'); return; }
  node.removeAttribute('display');
  node.setAttribute('opacity', Math.min(1, opacity).toFixed(3));
}

// --- Time -----------------------------------------------------------------

export const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
export const lerp = (a, b, p) => a + (b - a) * p;
const smooth = (p) => p * p * (3 - 2 * p);
/** 0 before `a`, 1 after `b`, eased between. */
export const ramp = (t, a, b) => smooth(clamp((t - a) / (b - a)));
/** Up and back down again across [a, b]: a hop, a nod, a flash. */
export const arc = (t, a, b) => Math.sin(Math.PI * clamp((t - a) / (b - a)));
/** 1 inside [a, b] with soft edges, 0 outside. */
export const during = (t, a, b, soft = 0.3) => Math.min(ramp(t, a - soft, a), 1 - ramp(t, b, b + soft));
export const sway = (t, seconds, phase = 0) => Math.sin((t / seconds + phase) * 2 * Math.PI);
/** Keyframes: keys(t, [time, value], ...) eases between neighbours. */
export function keys(t, ...frames) {
  if (t <= frames[0][0]) return frames[0][1];
  for (let i = 1; i < frames.length; i += 1) {
    const [at, value] = frames[i];
    if (t <= at) return lerp(frames[i - 1][1], value, ramp(t, frames[i - 1][0], at));
  }
  return frames[frames.length - 1][1];
}
/** Eyes shut for a tenth of a second every few seconds, never in unison. */
export const blinking = (t, seed) => (t + seed * 1.37) % (3.1 + seed * 0.23) < 0.12;

/** Named moments: cue('0:1') -> { start, end, said, sfx }. */
export function cues(watch) {
  const map = new Map(watch.sentences.map((s) => [`${s.p}:${s.s}`, {
    ...s, sfx: Object.fromEntries((s.sfx || []).map(([name, at]) => [name, at])), hits: (s.sfx || []).map(([, at]) => at),
  }]));
  return (key) => map.get(key);
}
/** How far open `who`'s mouth is: moving while they speak, 0 otherwise. */
export function talking(watch, who, t) {
  const on = watch.sentences.some((s) => s.said.some(([w, a, b]) => w === who && t > a + 0.06 && t < b - 0.12));
  return on ? 0.35 + 0.65 * Math.abs(Math.sin(t * 13) * Math.cos(t * 4.7)) : 0;
}

/** The camera: keeps (cx, cy) in the middle of the 640x440 stage. */
export function look(node, cx, cy, zoom) {
  const x = clamp(cx, 320 / zoom, 640 - 320 / zoom);
  const y = clamp(cy, 220 / zoom, 440 - 220 / zoom);
  node.setAttribute('transform', `translate(320 220) scale(${zoom.toFixed(3)}) translate(${(-x).toFixed(2)} ${(-y).toFixed(2)})`);
}

/** Repeatable scatter for stars, grass and the like. */
export function scatter(count, seed, make) {
  let n = seed;
  const next = () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
  for (let i = 0; i < count; i += 1) make(next, i);
}

// --- Props ------------------------------------------------------------------

/** A thought or speech bubble whose tail points at its own (0, 0). */
export function bubble(parent, width, height, tail = 18) {
  const node = group(parent);
  const y = -height - tail;
  path(node, `M${-width / 2 + 22} ${y} H${width / 2 - 22} Q${width / 2} ${y} ${width / 2} ${y + 22} V${-tail - 22} Q${width / 2} ${-tail} ${width / 2 - 22} ${-tail} H10 L0 0 L-10 ${-tail} H${-width / 2 + 22} Q${-width / 2} ${-tail} ${-width / 2} ${-tail - 22} V${y + 22} Q${-width / 2} ${y} ${-width / 2 + 22} ${y} Z`,
    '#fffaf1', { stroke: '#3b322c', 'stroke-width': 2.5, 'stroke-linejoin': 'round' });
  const inside = group(node, { transform: `translate(0 ${-tail - height / 2})` });
  return {
    node,
    inside,
    pose(x, y2, amount) {
      fade(node, amount);
      const s = 0.6 + 0.4 * amount;
      place(node, x, y2, { sx: s });
    },
  };
}

export function crown(parent) {
  const node = group(parent);
  path(node, 'M-20 8 L-24 -14 L-11 -4 L0 -20 L11 -4 L24 -14 L20 8 Z', '#f2b632', { stroke: '#a8711b', 'stroke-width': 2, 'stroke-linejoin': 'round' });
  oval(node, 0, 2, 3.5, 3.5, '#d9513f');
  oval(node, -12, 3, 2.4, 2.4, '#4d9a8f');
  oval(node, 12, 3, 2.4, 2.4, '#4d9a8f');
  return node;
}

export function sparkles(parent, count, radius) {
  const node = group(parent);
  const bits = [];
  for (let i = 0; i < count; i += 1) bits.push(path(node, 'M0 -7 Q1 -1 7 0 Q1 1 0 7 Q-1 1 -7 0 Q-1 -1 0 -7 Z', '#ffd766'));
  return {
    node,
    pose(x, y, t, amount) {
      fade(node, amount);
      if (amount <= 0) return;
      place(node, x, y);
      bits.forEach((bit, i) => {
        const a = (i / count) * 2 * Math.PI + t * 0.5;
        place(bit, Math.cos(a) * radius, Math.sin(a) * radius * 0.75, { sx: 0.6 + 0.5 * Math.abs(sway(t, 1.1, i * 0.37)) });
      });
    },
  };
}

/** A cup seen from the side with its water visible at the rim. */
export function redCup(parent) {
  const node = group(parent);
  line(node, 'M15 -24 Q31 -25 29 -13 Q27 -4 13 -7', '#b93a2c', 5);
  path(node, 'M-18 -32 H18 L14 -4 Q13 0 9 0 H-9 Q-13 0 -14 -4 Z', '#d94a38');
  path(node, 'M-18 -32 H-9 L-7 0 H-9 Q-13 0 -14 -4 Z', '#e8705c');
  oval(node, 0, -32, 18, 4.5, '#a83226');
  const water = oval(node, 0, -31, 15.5, 3.2, '#a8d8ea');
  return { node, pose(x, y, { r = 0, water: w = 0, scale = 1 } = {}) { place(node, x, y, { r, sx: scale }); fade(water, w); } };
}

// --- People -----------------------------------------------------------------

/**
 * A standing person, feet at (0, 0). `h` is height, `head` the head radius;
 * children are big-headed. Hands are aimed by position and the arms bend to
 * follow, which is all the "animation rig" these stories need.
 */
export function person(parent, {
  h, head, hair, hairStyle = 'short', top, bottom, skirt = false, skin = '#f6cfa9', collar = null,
}) {
  const node = group(parent);
  const shadow = oval(node, 0, 1, head * 1.15, 6, '#2a2018', { opacity: 0.18 });
  const neckY = -(h - head * 1.85);
  const hipY = neckY * 0.46;
  const half = head * 0.72;
  const armBack = group(node);
  const legs = [0, 1].map(() => line(node, '', skirt ? skin : bottom, head * (skirt ? 0.3 : 0.44)));
  const feet = [0, 1].map(() => oval(node, 0, 0, head * 0.34, head * 0.17, '#5b4436'));
  const upper = group(node);
  if (skirt) path(upper, `M${-half * 0.8} ${hipY - 6} L${-half * 1.4} ${hipY * 0.36} Q0 ${hipY * 0.26} ${half * 1.4} ${hipY * 0.36} L${half * 0.8} ${hipY - 6} Z`, bottom);
  path(upper, `M${-half * 0.55} ${neckY + 3} Q${-half * 1.1} ${neckY + 4} ${-half * 1.05} ${neckY + 20} L${-half * 0.95} ${hipY + 3} Q0 ${hipY + 9} ${half * 0.95} ${hipY + 3} L${half * 1.05} ${neckY + 20} Q${half * 1.1} ${neckY + 4} ${half * 0.55} ${neckY + 3} Z`, top);
  if (collar) path(upper, `M${-half * 0.45} ${neckY + 1} L0 ${neckY + 17} L${half * 0.45} ${neckY + 1} Z`, collar);
  box(upper, -head * 0.2, neckY - 6, head * 0.4, 13, skin, { rx: 4 });

  const face = group(upper);
  if (hairStyle === 'bob') path(face, `M${-head * 1.12} ${head * 0.62} Q${-head * 1.3} ${-head * 1.15} 0 ${-head * 1.2} Q${head * 1.3} ${-head * 1.15} ${head * 1.12} ${head * 0.62} Q0 ${head * 0.95} ${-head * 1.12} ${head * 0.62} Z`, hair);
  if (hairStyle === 'bun') { oval(face, head * 0.45, -head * 1.12, head * 0.42, head * 0.38, hair); oval(face, 0, -head * 0.12, head * 1.08, head * 1.05, hair); }
  oval(face, -head * 0.95, head * 0.12, head * 0.17, head * 0.22, skin);
  oval(face, head * 0.95, head * 0.12, head * 0.17, head * 0.22, skin);
  oval(face, 0, 0, head * 0.96, head * 0.94, skin);
  if (hairStyle === 'bob' || hairStyle === 'bun') {
    path(face, `M${-head * 1.02} ${head * 0.12} Q${-head * 1.1} ${-head * 1.1} 0 ${-head * 1.1} Q${head * 1.1} ${-head * 1.1} ${head * 1.02} ${head * 0.12} Q${head * 0.8} ${-head * 0.34} ${head * 0.45} ${-head * 0.44} Q0 ${-head * 0.28} ${-head * 0.5} ${-head * 0.38} Q${-head * 0.85} ${-head * 0.28} ${-head * 1.02} ${head * 0.12} Z`, hair);
  } else {
    path(face, `M${-head * 1.02} ${head * 0.05} Q${-head * 1.2} ${-head * 0.95} ${-head * 0.5} ${-head * 1.08} L${-head * 0.3} ${-head * 1.3} L${-head * 0.05} ${-head * 1.12} L${head * 0.28} ${-head * 1.28} L${head * 0.42} ${-head * 1.06} Q${head * 1.2} ${-head * 0.9} ${head * 1.02} ${head * 0.05} L${head * 0.8} ${-head * 0.36} L${head * 0.45} ${-head * 0.52} L${head * 0.2} ${-head * 0.32} L${-head * 0.1} ${-head * 0.54} L${-head * 0.42} ${-head * 0.32} L${-head * 0.78} ${-head * 0.42} Z`, hair);
  }
  const features = group(face);
  const eye = [-1, 1].map((side) => {
    const e = group(features);
    oval(e, 0, 0, head * 0.115, head * 0.165, '#33261f');
    oval(e, head * 0.04, -head * 0.06, head * 0.042, head * 0.05, '#ffffff');
    return { e, side };
  });
  const lids = [-1, 1].map((side) => line(features, `M${side * head * 0.38 - head * 0.14} ${head * 0.1} q${head * 0.14} ${head * 0.1} ${head * 0.28} 0`, '#33261f', 2.4));
  const brows = [-1, 1].map((side) => line(features, `M${side * head * 0.38 - head * 0.15} 0 q${head * 0.15} ${-head * 0.09} ${head * 0.3} 0`, hair, 2.4));
  [-1, 1].forEach((side) => oval(features, side * head * 0.62, head * 0.36, head * 0.16, head * 0.1, '#ef9a86', { opacity: 0.55 }));
  const smile = line(features, '', '#8a3d32', 2.6);
  const open = oval(features, 0, head * 0.5, head * 0.17, head * 0.16, '#8a3d32');
  const armFront = group(node);

  const makeArm = (holder) => ({ sleeve: line(holder, '', top, head * 0.4), hand: oval(holder, 0, 0, head * 0.22, head * 0.22, skin) });
  const arms = { left: makeArm(armBack), right: makeArm(armFront) };
  const shoulder = neckY + 15;
  const reach = (hipY - neckY) * 1.02;

  function arm(side, target) {
    const dir = side === 'left' ? -1 : 1;
    const sx = dir * half * 0.86;
    const [hx, hy] = target || [dir * half * 1.35, shoulder + reach];
    // The elbow sags below and outside the straight line from shoulder to hand.
    const slack = clamp(1 - Math.hypot(hx - sx, hy - shoulder) / (reach * 1.5));
    const ex = (sx + hx) / 2 + dir * (4 + slack * 24);
    const ey = (shoulder + hy) / 2 + slack * 22;
    arms[side].sleeve.setAttribute('d', `M${sx} ${shoulder} Q${ex} ${ey} ${hx} ${hy}`);
    arms[side].hand.setAttribute('cx', hx);
    arms[side].hand.setAttribute('cy', hy);
  }

  return {
    node,
    shoulder,
    headY: neckY - head * 0.86,
    pose(x, y, {
      scale = 1, gazeX = 0, gazeY = 0, tilt = 0, lean = 0, mouth = 0, shut = false, happy = 0.6, brow = 0, walk = 0, crouch = 0, left = null, right = null, t = 0, seed = 1, opacity = 1,
    } = {}) {
      fade(node, opacity);
      if (opacity <= 0.001) return;
      const step = Math.sin(walk * Math.PI * 2);
      const drop = -hipY * 0.62 * crouch;
      place(node, x, y - Math.abs(step) * 3, { sx: scale });
      fade(shadow, 0.18);
      legs.forEach((leg, i) => {
        const dir = i ? 1 : -1;
        const swing = dir * step * head * 0.36;
        const footX = dir * half * 0.5 + swing;
        leg.setAttribute('d', `M${dir * half * 0.42} ${hipY + drop - 2} Q${footX * 0.9 + dir * crouch * 16} ${(hipY + drop) / 2} ${footX} -4`);
        feet[i].setAttribute('cx', footX);
        feet[i].setAttribute('cy', -3 - Math.max(0, dir * Math.cos(walk * Math.PI * 2)) * (walk ? 5 : 0));
      });
      upper.setAttribute('transform', `translate(0 ${drop.toFixed(2)}) rotate(${lean.toFixed(2)} 0 ${hipY})`);
      [armBack, armFront].forEach((n) => n.setAttribute('transform', upper.getAttribute('transform')));
      place(face, 0, neckY - head * 0.86 + sway(t, 3.4, seed * 0.31) * 0.8, { r: tilt });
      place(features, gazeX * head * 0.24, gazeY * head * 0.16);
      const closed = shut || blinking(t, seed);
      eye.forEach(({ e, side }) => { fade(e, closed ? 0 : 1); place(e, side * head * 0.38 + gazeX * 1.5, head * 0.1 + gazeY * 1.2, { sx: 1, sy: 1 + brow * 0.18 }); });
      lids.forEach((l) => fade(l, closed ? 1 : 0));
      brows.forEach((b) => place(b, 0, -head * 0.22 - brow * head * 0.13));
      const w = head * 0.24;
      smile.setAttribute('d', `M${-w} ${head * 0.48 - happy * 2} Q0 ${head * 0.48 + happy * head * 0.24} ${w} ${head * 0.48 - happy * 2}`);
      fade(smile, mouth > 0.05 ? 0 : 1);
      fade(open, mouth > 0.05 ? 1 : 0);
      open.setAttribute('ry', (head * (0.05 + 0.17 * mouth)).toFixed(2));
      arm('left', left);
      arm('right', right);
    },
  };
}

// --- The cat ----------------------------------------------------------------

/** Curled up or crouching, facing left; its paws are at about (0, 0). */
export function cat(parent) {
  const fur = '#eb9a45';
  const dark = '#cf7728';
  const cream = '#fff4e2';
  const node = group(parent);
  const shadow = oval(node, 14, 1, 58, 6, '#2a2018', { opacity: 0.18 });
  const tail = line(node, '', fur, 13);
  const tip = line(node, '', cream, 12);
  const body = group(node);
  path(body, 'M-34 0 Q-42 -34 -12 -45 Q26 -58 56 -34 Q74 -16 66 0 Z', fur);
  path(body, 'M8 -51 Q12 -38 8 -28 M26 -52 Q32 -38 27 -27 M44 -45 Q51 -33 46 -22', 'none', { stroke: dark, 'stroke-width': 6, 'stroke-linecap': 'round' });
  path(body, 'M-34 0 Q-40 -26 -20 -32 Q-4 -22 -10 0 Z', cream);
  const paws = [-30, -12].map((x) => oval(node, x, -4, 10, 6, cream));
  const headNode = group(node);
  path(headNode, 'M-25 -14 L-24 -42 L-6 -26 Z', fur);
  path(headNode, 'M25 -14 L24 -42 L6 -26 Z', fur);
  path(headNode, 'M-21 -20 L-21 -34 L-12 -26 Z', '#f3b9a0');
  path(headNode, 'M21 -20 L21 -34 L12 -26 Z', '#f3b9a0');
  oval(headNode, 0, 0, 30, 26, fur);
  path(headNode, 'M-7 -25 V-14 M0 -26 V-12 M7 -25 V-14', 'none', { stroke: dark, 'stroke-width': 4, 'stroke-linecap': 'round' });
  path(headNode, 'M0 -5 Q-20 0 -16 14 Q0 28 16 14 Q20 0 0 -5 Z', cream);
  const tongue = path(headNode, 'M-4 12 Q0 24 4 12 Z', '#e8776f');
  const mouthOpen = oval(headNode, 0, 15, 6, 6, '#8a3d32');
  path(headNode, 'M-4 3 H4 L0 8 Z', '#d77466');
  line(headNode, 'M0 8 Q-3 13 -8 11 M0 8 Q3 13 8 11', '#6b4a35', 1.8);
  line(headNode, 'M-18 7 L-36 3 M-18 11 L-35 13 M18 7 L36 3 M18 11 L35 13', '#fffaf1', 1.4);
  const eyes = [-12, 12].map((x) => { const e = group(headNode, { transform: `translate(${x} -3)` }); oval(e, 0, 0, 5.2, 6.4, '#8fae3c'); oval(e, 0, 0, 2.6, 5.4, '#2b221c'); oval(e, 1.4, -2.4, 1.3, 1.6, '#fff'); return e; });
  const lids = line(headNode, 'M-18 -3 Q-12 3 -6 -3 M6 -3 Q12 3 18 -3', '#4a3324', 2.4);
  return {
    node,
    pose(x, y, {
      flip = false, scale = 1, headX = 0, headY = 0, tilt = 0, shut = false, mouth = 0, lick = 0, t = 0, asleep = 0, opacity = 1, paw = 0, peeking = false,
    } = {}) {
      fade(node, opacity);
      if (opacity <= 0.001) return;
      place(node, x, y, { sx: flip ? -scale : scale, sy: scale });
      // Peeking over an edge: just a head and two paws on the ledge.
      [body, tail, tip].forEach((part) => fade(part, peeking ? 0 : 1));
      fade(shadow, peeking ? 0 : 0.18);
      const breath = sway(t, asleep ? 3.6 : 2.6);
      place(body, 0, 0, { sx: 1, sy: 1 + breath * (asleep ? 0.03 : 0.014) });
      const wag = sway(t, asleep ? 7 : 2.7) * (asleep ? 2 : 11);
      tail.setAttribute('d', asleep ? 'M60 -8 Q70 4 30 -4 Q6 -8 -4 -5' : `M62 -10 Q92 -12 ${88 + wag * 0.4} -42 Q${86 + wag} -58 ${94 + wag} -66`);
      tip.setAttribute('d', asleep ? 'M6 -6 Q0 -7 -4 -5' : `M${89 + wag * 0.9} -58 Q${90 + wag} -63 ${94 + wag} -66`);
      place(headNode, -20 + headX, -50 + headY + asleep * 28 + breath * 0.7, { r: tilt });
      const closed = shut || asleep > 0.5 || blinking(t, 4);
      eyes.forEach((e) => fade(e, closed ? 0 : 1));
      fade(lids, closed ? 1 : 0);
      fade(mouthOpen, mouth > 0.05 ? 1 : 0);
      mouthOpen.setAttribute('ry', (2 + 7 * mouth).toFixed(2));
      fade(tongue, lick > 0.05 ? 1 : 0);
      place(tongue, 0, 0, { sx: 1, sy: 0.4 + lick });
      paws.forEach((p, i) => place(p, peeking ? i * 14 - 3 : 0, (peeking ? -24 : 0) - (i ? 0 : paw * 24)));
    },
  };
}
