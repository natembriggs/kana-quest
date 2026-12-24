// 宇宙人と猫 — see kit.js for the one rule: draw(t) depends on t alone.
import {
  arc, box, bubble, cat, crown, cues, during, el, fade, group, keys, line, look, oval, path, person, place, ramp, scatter, shade, sparkles, sway, talking,
} from './kit.js';

function ufo(parent) {
  const node = group(parent);
  const beam = path(node, 'M-34 -10 L-78 44 H78 L34 -10 Z', '#a9f5d8', { opacity: 0.35 });
  const legs = line(node, 'M-34 -14 L-46 6 M34 -14 L46 6', '#6d7f8a', 6);
  const dome = path(node, 'M-38 -34 Q-36 -82 0 -82 Q36 -82 38 -34 Z', '#bfeee4', { opacity: 0.75, stroke: '#e9fffa', 'stroke-width': 2 });
  path(node, 'M-24 -46 Q-22 -70 -6 -74', 'none', { stroke: '#fff', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.8 });
  oval(node, 0, -24, 84, 20, '#8fa3ae');
  oval(node, 0, -29, 78, 14, '#c3d2d8');
  const lights = [-58, -30, 0, 30, 58].map((x) => oval(node, x, -17 + Math.abs(x) * -0.05, 6, 4.5, '#7df0c4'));
  return {
    node,
    dome,
    pose(x, y, {
      r = 0, scale = 1, t = 0, landed = 0, opacity = 1,
    } = {}) {
      fade(node, opacity);
      place(node, x, y, { r, sx: scale });
      fade(beam, 0.35 * (1 - landed));
      fade(legs, landed);
      lights.forEach((l, i) => l.setAttribute('fill', sway(t, 0.9, i * 0.2) > 0 ? '#7df0c4' : '#fff3a8'));
    },
  };
}

function alien(parent) {
  const green = '#8ecf6b';
  const node = group(parent);
  oval(node, 0, 1, 28, 5, '#0d1b18', { opacity: 0.25 });
  const legs = [-9, 9].map((x) => { const n = group(node); box(n, x - 8, -26, 16, 26, '#e9e2d2', { rx: 7 }); oval(n, x, -2, 11, 5, '#b9ad97'); return n; });
  const upper = group(node);
  const back = line(upper, '', '#e9e2d2', 11);
  const backHand = oval(upper, 0, 0, 6.5, 6.5, green);
  path(upper, 'M-19 -22 Q-24 -60 0 -62 Q24 -60 19 -22 Q0 -14 -19 -22 Z', '#f5efe1');
  oval(upper, 0, -40, 7, 7, '#5cc9c0');
  const head = group(upper);
  const antennae = line(head, '', green, 3.5);
  const balls = [0, 1].map(() => oval(head, 0, 0, 5, 5, '#c8ec8a'));
  path(head, 'M0 -44 Q40 -44 36 -8 Q30 24 0 24 Q-30 24 -36 -8 Q-40 -44 0 -44 Z', green);
  path(head, 'M-22 -34 Q-8 -42 8 -38', 'none', { stroke: '#b8e695', 'stroke-width': 6, 'stroke-linecap': 'round', opacity: 0.8 });
  const eyes = [-15, 15].map((x) => { const e = group(head); oval(e, 0, 0, 9.5, 12.5, '#1f2b28'); oval(e, 3, -5, 3.4, 4.2, '#fff'); oval(e, -3, 5, 1.8, 2, '#8fd6c4'); return { e, x }; });
  const lids = line(head, 'M-23 -8 Q-15 0 -7 -8 M7 -8 Q15 0 23 -8', '#1f2b28', 3);
  const smile = line(head, 'M-6 11 Q0 16 6 11', '#3c6b3a', 2.6);
  const open = oval(head, 0, 12, 6, 5, '#5a2f35');
  const front = line(upper, '', '#f5efe1', 11);
  const frontHand = oval(upper, 0, 0, 6.5, 6.5, green);
  return {
    node,
    pose(x, y, {
      scale = 1, bow = 0, mouth = 0, tilt = 0, t = 0, walk = 0, left = [-26, -34], right = [26, -34], opacity = 1, gazeX = -1,
    } = {}) {
      fade(node, opacity);
      if (opacity <= 0.001) return;
      place(node, x, y - Math.abs(Math.sin(walk * Math.PI * 2)) * 4, { sx: scale });
      legs.forEach((n, i) => place(n, Math.sin(walk * Math.PI * 2) * (i ? 5 : -5), 0));
      upper.setAttribute('transform', `rotate(${(-46 * bow).toFixed(2)} 0 -24)`);
      place(head, 0, -76 + sway(t, 2.4) * 1.2, { r: tilt - 14 * bow });
      const w = sway(t, 1.3) * 3;
      antennae.setAttribute('d', `M-12 -40 Q-16 -54 ${-20 + w} -62 M12 -40 Q16 -54 ${20 + w} -62`);
      balls.forEach((b, i) => { b.setAttribute('cx', (i ? 20 : -20) + w); b.setAttribute('cy', -64); });
      const shut = (t + 0.7) % 3.7 < 0.12 || bow > 0.7;
      eyes.forEach(({ e, x: ex }) => { fade(e, shut ? 0 : 1); place(e, ex + gazeX * 2.5, -8); });
      fade(lids, shut ? 1 : 0);
      fade(smile, mouth > 0.05 ? 0 : 1);
      fade(open, mouth > 0.05 ? 1 : 0);
      open.setAttribute('ry', (2 + 6 * mouth).toFixed(2));
      back.setAttribute('d', `M16 -52 Q${right[0] * 0.9 + 6} ${(right[1] - 52) / 2 + 6} ${right[0]} ${right[1]}`);
      backHand.setAttribute('cx', right[0]); backHand.setAttribute('cy', right[1]);
      front.setAttribute('d', `M-16 -52 Q${left[0] * 0.9 - 6} ${(left[1] - 52) / 2 + 6} ${left[0]} ${left[1]}`);
      frontHand.setAttribute('cx', left[0]); frontHand.setAttribute('cy', left[1]);
    },
  };
}

const PEOPLE = {
  dad: { h: 212, head: 27, hair: '#2f2622', top: '#3d5470', bottom: '#6b5a4c' },
  mum: { h: 196, head: 26, hair: '#4a3126', hairStyle: 'bun', top: '#b0708a', bottom: '#e8dcc6', skirt: true, collar: '#fbf3e4' },
  shun: { h: 128, head: 28, hair: '#251d1a', top: '#dba338', bottom: '#dba338' },
};

function garden(root) {
  const scene = group(root);
  box(scene, 0, 0, 640, 440, shade(scene, '#141c3d', '#24335e', '#3b4a72'));
  const stars = [];
  scatter(46, 11, (r) => stars.push(oval(scene, r() * 640, r() * 210, 0.9 + r() * 1.2, 0.9 + r() * 1.2, '#fff6d8')));
  oval(scene, 548, 66, 44, 44, '#f8e9b8', { opacity: 0.14 });
  oval(scene, 548, 66, 28, 28, '#fbeec4');
  path(scene, 'M200 330 Q230 236 300 262 Q340 212 410 252 Q470 214 530 256 Q590 226 640 262 V340 H200 Z', '#1c3340');
  for (let x = 232; x < 640; x += 26) box(scene, x, 262, 22, 74, x % 52 ? '#4b3d3b' : '#54443f', { rx: 2 });
  box(scene, 226, 276, 414, 6, '#3c302f');
  path(scene, 'M0 330 Q320 312 640 330 V440 H0 Z', shade(scene, '#3f6b45', '#274a37'));
  // The house: eaves, a lit room behind open doors, and the veranda.
  box(scene, 0, 74, 214, 246, '#5a4334');
  box(scene, 18, 104, 172, 204, shade(scene, '#ffdf9a', '#f7bd6b'));
  box(scene, 66, 226, 88, 40, '#4f8f8a', { rx: 10 });
  box(scene, 60, 256, 100, 40, '#3f7a77', { rx: 8 });
  box(scene, 78, 128, 42, 30, '#fff5d9', { stroke: '#a87c4c', 'stroke-width': 4 });
  [[18, 104], [160, 104]].forEach(([x, y]) => { box(scene, x, y, 40, 204, '#fff3d4', { opacity: 0.55 }); line(scene, `M${x + 20} ${y} v204 M${x} ${y + 68} h40 M${x} ${y + 136} h40`, '#8b6747', 3); });
  path(scene, 'M-10 82 L-10 48 L214 48 L246 86 Z', '#39415a');
  line(scene, 'M-10 84 H246', '#2a3046', 7);
  box(scene, 0, 306, 232, 14, '#a97b52');
  box(scene, 0, 320, 232, 10, '#74523a');
  // The answer to the question, in plain sight from the first shot.
  const inside = cat(scene);
  const glow = path(scene, 'M10 330 H226 L300 440 H0 Z', '#ffd98a', { opacity: 0.16 });
  scatter(40, 5, (r) => { const x = r() * 640; const y = 344 + r() * 92; line(scene, `M${x} ${y} l-3 -8 M${x} ${y} l3 -9`, '#5a8f57', 1.8, { opacity: 0.7 }); });
  return { scene, stars, glow, inside };
}

function livingRoom(root) {
  const scene = group(root);
  box(scene, 0, 0, 640, 440, shade(scene, '#f6dfb6', '#eec78d'));
  box(scene, 0, 338, 640, 102, shade(scene, '#b98554', '#966439'));
  line(scene, 'M0 338 H640', '#8a5d38', 6);
  // A window onto the garden, where the UFO is parked.
  box(scene, 440, 62, 150, 122, '#1d2a52', { stroke: '#8b6747', 'stroke-width': 9 });
  scatter(14, 21, (r) => oval(scene, 450 + r() * 130, 70 + r() * 70, 1.3, 1.3, '#fff6d8'));
  const clip = el(scene, 'clipPath', { id: 'watch-window' });
  box(clip, 445, 66, 140, 113, '#000');
  const outside = group(scene, { 'clip-path': 'url(#watch-window)' });
  box(outside, 440, 160, 150, 30, '#2c5140');
  const away = ufo(outside);
  line(scene, 'M515 62 V184 M440 123 H590', '#8b6747', 5);
  box(scene, 70, 76, 74, 56, '#fff5dc', { stroke: '#a87c4c', 'stroke-width': 6 });
  path(scene, 'M80 124 L98 98 L112 114 L124 102 L136 124 Z', '#8db48a');
  line(scene, 'M52 338 V190', '#7a5a42', 6);
  path(scene, 'M26 192 L38 152 H68 L80 192 Z', '#fff0bf');
  oval(scene, 53, 200, 90, 66, '#fff3b8', { opacity: 0.2 });
  oval(scene, 320, 398, 250, 30, '#c9604d');
  oval(scene, 320, 396, 226, 23, '#dd8a6c');
  // The sofa.
  box(scene, 178, 196, 284, 130, '#478a86', { rx: 28 });
  box(scene, 156, 236, 44, 128, '#3b7774', { rx: 20 });
  box(scene, 440, 236, 44, 128, '#3b7774', { rx: 20 });
  box(scene, 190, 290, 128, 44, '#64aaa2', { rx: 14 });
  box(scene, 322, 290, 128, 44, '#64aaa2', { rx: 14 });
  box(scene, 180, 328, 280, 36, '#3b7774', { rx: 10 });
  box(scene, 212, 236, 58, 54, '#f0c26a', { rx: 12, transform: 'rotate(-9 241 263)' });
  return { scene, away };
}

export function mount(svg, watch) {
  const cue = cues(watch);
  const c = Object.fromEntries(watch.sentences.map((s) => [`c${s.p}${s.s}`, cue(`${s.p}:${s.s}`)]));
  const root = group(svg);

  const out = garden(root);
  const ship = ufo(out.scene);
  const folks = ['dad', 'mum', 'shun'].map((k) => [k, person(out.scene, PEOPLE[k])]);
  const visitor = alien(out.scene);
  const ask = bubble(out.scene, 108, 62);
  crown(ask.inside).setAttribute('transform', 'translate(-20 3) scale(1.05)');
  const q = el(ask.inside, 'text', { x: 30, y: 14, 'font-size': 38, 'font-weight': 700, fill: '#3b322c', 'text-anchor': 'middle' });
  q.textContent = '？';
  const idea = bubble(out.scene, 86, 60);
  cat(group(idea.inside, { transform: 'translate(-3 23) scale(0.5)' })).pose(0, 0, { t: 0.5 });

  const inn = livingRoom(root);
  const kitty = cat(inn.scene);
  const bowl = group(inn.scene);
  path(bowl, 'M-22 -12 H22 L16 4 H-16 Z', '#4f7fb0');
  oval(bowl, 0, -12, 22, 5, '#8c5a34');
  const father = person(inn.scene, PEOPLE.dad);
  const boy = person(inn.scene, PEOPLE.shun);
  const guest = alien(inn.scene);
  const royal = crown(inn.scene);
  const shine = sparkles(inn.scene, 7, 46);
  const purr = [0, 1, 2].map(() => path(inn.scene, 'M0 4 C-12 -6 -6 -14 0 -7 C6 -14 12 -6 0 4 Z', '#e0685c'));
  const zed = [0, 1, 2].map(() => { const z = el(inn.scene, 'text', { 'font-size': 22, 'font-weight': 700, fill: '#5b6f8e' }); z.textContent = 'z'; return z; });
  const curtain = box(svg, 0, 0, 640, 440, '#1a1614');

  const cut = c.c20.start - 0.9;
  const cut2 = c.c30.start - 0.7;
  const down = c.c01.sfx.thud;
  const hop = c.c02.sfx.pop;

  return function draw(t) {
    const outside = t < cut;
    fade(out.scene, outside ? 1 : 0);
    fade(inn.scene, outside ? 0 : 1);
    fade(curtain, Math.max(1 - ramp(t, 0.1, 1.3), arc(t, cut - 0.5, cut + 0.5), arc(t, cut2 - 0.35, cut2 + 0.35) * 0.85,
      ramp(t, watch.duration - 1, watch.duration - 0.1)));

    if (outside) {
      look(root,
        keys(t, [0, 320], [c.c02.start, 330], [c.c02.end, 420], [c.c03.start, 400], [c.c03.end, 250], [c.c04.start, 330], [c.c10.start, 210], [c.c12.start, 190], [c.c12.end, 190], [cut, 112]),
        keys(t, [0, 170], [c.c02.end, 300], [c.c04.start, 270], [c.c12.start, 260], [c.c12.start + 1, 262], [c.c12.end, 262], [cut, 235]),
        keys(t, [0, 1.12], [down, 1], [c.c02.end, 1.35], [c.c03.end, 1.1], [c.c04.start + 1, 1.15], [c.c10.start + 0.4, 1.35], [c.c12.start, 1.35], [c.c12.start + 1, 1.2], [c.c12.end + 0.2, 1.2], [cut, 2.1]));
      out.stars.forEach((s, i) => s.setAttribute('opacity', (0.45 + 0.55 * Math.abs(sway(t, 3 + (i % 5) * 0.6, i * 0.17))).toFixed(2)));

      out.inside.pose(112, 257, { t, scale: 0.5 });

      const fall = ramp(t, c.c01.start - 0.2, down);
      ship.pose(keys(t, [c.c01.start - 0.2, 660], [c.c01.start + 1.8, 420], [down, 508]), -60 + fall * 412 + (1 - fall) * sway(t, 1.1) * 8, {
        r: (1 - fall) * sway(t, 1.7) * 9, t, landed: ramp(t, down - 0.5, down),
      });
      const jump = ramp(t, hop - 0.1, hop + 0.8);
      const ask0 = c.c04.said.find((s) => s[0] === 'alien');
      visitor.pose(508 - jump * 122, 300 + jump * 96 - arc(t, hop - 0.1, hop + 0.8) * 62, {
        t,
        opacity: ramp(t, hop - 0.4, hop - 0.1),
        mouth: talking(watch, 'alien', t),
        tilt: during(t, ask0[1], ask0[2]) * 10 * sway(t, 1.6),
        left: [-30 - 8 * during(t, ask0[1], ask0[2]), -38 - 26 * during(t, ask0[1], ask0[2])],
        right: [28, -36 - 22 * arc(t, hop + 0.9, hop + 1.9)],
        gazeX: t < c.c03.start ? 0 : -1,
      });

      const said = (who, k) => { const s = c[k].said.find((x) => x[0] === who); return during(t, s[1] - 0.1, c[k].end); };
      const point = { shun: said('shun', 'c10'), dad: said('dad', 'c11'), mum: during(t, c.c12.said[1][1] + 1.1, c.c12.end + 1) };
      const shake = during(t, c.c12.said[1][1], c.c12.said[1][1] + 1);
      const shocked = { dad: during(t, c.c10.end - 0.9, c.c11.start), mum: during(t, c.c11.end - 0.9, c.c12.start) };
      const spots = { mum: [66, 386], dad: [160, 390], shun: [252, 402] };
      folks.forEach(([who, puppet], i) => {
        const a = c.c03.start + 0.2 + (2 - i) * 0.35;
        const go = ramp(t, a, a + 1.9);
        const [x, y] = spots[who];
        puppet.pose(108 + (x - 108) * go, 322 + (y - 322) * go, {
          t,
          seed: i + 2,
          scale: 0.82 + 0.18 * go,
          opacity: ramp(t, a - 0.1, a + 0.25),
          walk: go > 0 && go < 1 ? (t - a) * 1.7 : 0,
          mouth: talking(watch, who, t),
          tilt: who === 'mum' ? shake * sway(t, 0.45) * 8 : 0,
          gazeX: who === 'shun' ? keys(t, [c.c10.start, 0.9], [c.c10.start + 0.5, -0.9], [c.c11.end, -0.8], [c.c12.start, -0.8])
            : who === 'mum' ? keys(t, [c.c12.said[1][1] + 1, 0.9], [c.c12.said[1][1] + 1.4, -0.9])
              : keys(t, [c.c11.start, 0.9], [c.c11.start + 0.6, -0.9]),
          gazeY: who === 'shun' && t > c.c10.start && t < c.c12.end ? -0.6 : 0.2,
          brow: shocked[who] || during(t, c.c03.end, c.c04.end) * 0.8,
          left: who === 'shun' && point.shun > 0 ? [-24 - 40 * point.shun, -62 - 34 * point.shun]
            : who === 'mum' && point.mum > 0 ? [-24 - 24 * point.mum, -100 - 30 * point.mum]
              : who === 'dad' && point.dad > 0 ? [-24 - 34 * point.dad, -96 - 34 * point.dad] : null,
          right: who === 'dad' && shocked.dad > 0 ? [24 - 6 * shocked.dad, -92 - 36 * shocked.dad] : null,
        });
      });
      ask.pose(388, 286, during(t, ask0[1] + 0.2, c.c04.end + 0.7, 0.25));
      idea.pose(70, 186, during(t, c.c12.said[1][1] + 1.1, cut - 0.3, 0.25));
      return;
    }

    // Indoors: His Majesty.
    const stroke = during(t, c.c22.start + 0.7, c.c22.end + 1.4, 0.5);
    const served = c.c21.sfx.tock;
    const eating = during(t, served + 0.1, c.c22.start + 0.1, 0.25);
    const asleep = ramp(t, c.c33.start + 0.4, c.c33.start + 1.6);
    look(root,
      keys(t, [cut, 330], [c.c21.start, 320], [c.c22.end, 300], [cut2, 300], [cut2 + 0.01, 390], [c.c31.end, 380], [c.c32.start, 320], [c.c32.end, 320], [c.c33.end + 0.6, 390]),
      keys(t, [cut, 260], [c.c32.start, 262], [c.c33.start, 270], [c.c33.end + 0.6, 220]),
      keys(t, [cut, 1.5], [c.c20.end, 1.75], [c.c21.start + 0.8, 1.12], [c.c22.start + 0.6, 1.5], [cut2, 1.5], [cut2 + 0.01, 1.1], [c.c31.end, 1.2], [c.c32.start, 1.9], [c.c32.end + 0.4, 1.9], [c.c33.end + 0.6, 1.12]));
    kitty.pose(318, 292, {
      t,
      headX: -eating * 10,
      headY: eating * (21 + 4 * sway(t, 0.55)) + stroke * 2,
      shut: stroke > 0.4 || eating > 0.5,
      tilt: stroke * 5 * sway(t, 1.2),
      mouth: talking(watch, 'cat', t),
      asleep,
    });
    // Dad brings dinner from the left and leaves it by the royal paws.
    const inDad = keys(t, [c.c21.start - 0.2, 0], [served - 0.5, 1], [c.c22.start - 0.2, 1], [c.c22.start + 1, 0]);
    const dadX = -70 + inDad * 250;
    const reach = ramp(t, served - 0.8, served) * (1 - ramp(t, served + 0.15, served + 0.7));
    const hold = [36 + 40 * reach, -104 - 12 * reach];
    father.pose(dadX, 420, {
      t, seed: 2, opacity: t < cut2 ? 1 : 0, gazeX: 1, gazeY: 0.4, walk: inDad > 0.01 && inDad < 0.99 ? t * 1.6 : 0, right: t < served + 0.7 ? hold : null, lean: 9 * reach,
    });
    if (t < served) place(bowl, dadX + hold[0] + 6 + reach * 10, 420 + hold[1] - 4 - reach * 8);
    else place(bowl, 272, 292);
    fade(bowl, 1);
    // Shun, from the right, with a hand for the royal head.
    const inBoy = keys(t, [c.c22.start - 0.9, 0], [c.c22.start + 0.7, 1]);
    boy.pose(700 - inBoy * 292, 416, {
      t, seed: 4, opacity: t < cut2 ? 1 : 0, gazeX: -1, gazeY: 0, walk: inBoy > 0.01 && inBoy < 0.99 ? t * 1.7 : 0, happy: 1,
      left: stroke > 0 ? [-26 - stroke * (56 + 8 * sway(t, 1.2)), -64 - stroke * 68] : null,
      scale: 1.1,
    });
    purr.forEach((heart, i) => {
      const p = ((t - c.c22.start) / 1.6 + i / 3) % 1;
      fade(heart, stroke * Math.sin(Math.PI * Math.abs(p)) * 0.9);
      place(heart, 336 + i * 14 + 6 * sway(t, 1.4, i * 0.3), 212 - p * 44, { sx: 0.9 });
    });
    // The alien understands.
    const spoke = c.c31.said.find((s) => s[0] === 'alien');
    const bow = keys(t, [spoke[1] + 1.1, 0], [spoke[2], 1], [c.c31.end + 0.2, 1], [c.c31.end + 0.9, 0]);
    const leave = ramp(t, c.c33.start - 0.6, c.c33.start + 1.3);
    const step = keys(t, [cut2 - 0.1, 0], [c.c30.start + 0.3, 0.55], [c.c31.start, 0.55], [c.c31.start + 1.4, 1]) - leave;
    const nod = during(t, c.c30.said[1][1], c.c30.end, 0.2);
    guest.pose(670 - step * 218, 412, {
      t,
      scale: 1.12,
      opacity: t < cut2 - 0.1 ? 0 : 1,
      bow: bow + nod * 0.16 * Math.abs(sway(t, 0.9)),
      mouth: talking(watch, 'alien', t),
      walk: (t > c.c31.start && t < c.c31.start + 1.4) || (leave > 0.01 && leave < 0.99) || t < c.c30.start + 0.3 ? t * 1.6 : 0,
      left: nod > 0 ? [-14, -50 - 8 * nod] : [-26 + 10 * bow, -34],
      right: [26 - 20 * bow, -34],
      gazeX: leave > 0.1 ? 1 : -1,
    });
    const crowned = ramp(t, c.c31.sfx.chime - 0.5, c.c31.sfx.chime + 0.3);
    fade(royal, crowned);
    place(royal, 298 + asleep * 1, 206 - (1 - crowned) * 40 + asleep * 29, { r: asleep * -9 });
    shine.pose(298, 238, t, during(t, c.c31.sfx.chime, c.c31.sfx.chime + 1.8, 0.4));
    zed.forEach((z, i) => {
      const p = ((t - c.c33.start) / 2.6 + i / 3) % 1;
      fade(z, asleep > 0.9 ? Math.sin(Math.PI * Math.abs(p)) : 0);
      place(z, 326 + p * 34, 236 - p * 60, { sx: 0.6 + p * 0.7 });
    });
    const lift = ramp(t, c.c33.sfx['ufo-away'], c.c33.sfx['ufo-away'] + 2.2);
    inn.away.pose(520 + lift * 60, 172 - lift * 130, { scale: 0.42 - lift * 0.12, t, landed: 1 - ramp(t, c.c33.sfx['ufo-away'], c.c33.sfx['ufo-away'] + 0.4), r: lift * 14 });
  };
}
