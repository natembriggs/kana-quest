// 赤いカップ — see kit.js for the one rule: draw(t) depends on t alone.
// The picture tells the learner where the cup went before Hana finds out.
import {
  arc, box, bubble, cat, clamp, cues, during, el, fade, group, keys, line, look, oval, path, person, place, ramp, redCup, shade, sparkles, sway, talking,
} from './kit.js';

const HANA = { h: 176, head: 32, hair: '#3a2820', hairStyle: 'bob', top: '#e2ad3b', bottom: '#5a7d9a', skirt: true, collar: '#fff6e6' };

function jug(parent) {
  const node = group(parent);
  line(node, 'M20 -38 Q44 -36 38 -14 Q34 -4 18 -8', '#d6e6ea', 6);
  path(node, 'M-22 -52 L-32 -58 L-20 -44 L-18 -4 Q-17 0 -12 0 H12 Q17 0 18 -4 L22 -52 Z', '#eaf4f5', { stroke: '#b9d0d6', 'stroke-width': 2 });
  path(node, 'M-19 -34 H20 L18 -4 Q17 0 12 0 H-12 Q-17 0 -18 -4 Z', '#a8d8ea', { opacity: 0.8 });
  return node;
}

/** Falling water from (x, y) down to `to`, drawn as a wobbling ribbon. */
function stream(parent) {
  const node = line(parent, '', '#9fd3e8', 6, { opacity: 0.9 });
  return (x, y, to, t, amount) => {
    fade(node, amount * 0.9);
    const w = sway(t, 0.18) * 1.4;
    node.setAttribute('d', `M${x} ${y} Q${x - 5 + w} ${y + 6} ${x - 6} ${(y + to) / 2} T${x - 6 + w * 0.5} ${to}`);
  };
}

function kitchen(root) {
  const scene = group(root);
  box(scene, 0, 0, 640, 440, shade(scene, '#fdf0d6', '#f6dcae'));
  for (let x = 330; x < 640; x += 38) for (let y = 120; y < 236; y += 38) box(scene, x + 1.5, y + 1.5, 35, 35, '#fbf6ea', { rx: 3 });
  const sky = box(scene, 60, 46, 190, 168, '#ffd9a0');
  const clip = el(scene, 'clipPath', { id: 'watch-kitchen-window' });
  box(clip, 60, 46, 190, 168, '#000');
  const view = group(scene, { 'clip-path': 'url(#watch-kitchen-window)' });
  const sun = oval(view, 0, 0, 26, 26, '#ffb545');
  const halo = oval(view, 0, 0, 44, 44, '#ffd27a', { opacity: 0.4 });
  path(view, 'M50 190 Q96 152 142 180 Q188 146 260 186 V220 H50 Z', '#8dbb7c');
  path(view, 'M50 206 Q120 182 180 200 T260 198 V220 H50 Z', '#6da267');
  box(scene, 60, 46, 190, 168, 'none', { stroke: '#a87342', 'stroke-width': 10, rx: 3 });
  line(scene, 'M155 46 V214 M60 126 H250', '#a87342', 6);
  path(scene, 'M44 36 H108 Q100 110 52 150 Z', '#f8f2e2', { opacity: 0.95 });
  path(scene, 'M266 36 H202 Q210 110 258 150 Z', '#f8f2e2', { opacity: 0.95 });
  line(scene, 'M36 36 H274', '#8a5d38', 7);
  box(scene, 340, 82, 270, 10, '#a87342', { rx: 3 });
  [[366, '#7aa7b8'], [402, '#f0c26a'], [438, '#8db48a']].forEach(([x, c]) => box(scene, x, 52, 26, 30, c, { rx: 5 }));
  [[510, 34], [552, 26]].forEach(([x, h]) => { box(scene, x, 82 - h, 24, h, '#f5efe1', { rx: 4 }); line(scene, `M${x + 12} ${82 - h} q-10 -16 -14 -18 M${x + 12} ${82 - h} q2 -18 0 -24 M${x + 12} ${82 - h} q10 -14 16 -14`, '#6da267', 4); });
  box(scene, 320, 236, 320, 14, '#c99561', { rx: 3 });
  box(scene, 326, 250, 314, 92, '#8fb3a7');
  [336, 438, 540].forEach((x) => { box(scene, x, 260, 92, 72, '#a3c4b8', { rx: 5 }); oval(scene, x + 80, 296, 4, 4, '#f4ead6'); });
  path(scene, 'M540 236 Q540 196 572 196 Q604 196 604 236 Z', '#c8463a');
  line(scene, 'M552 204 Q572 172 592 204', '#5b4436', 5);
  path(scene, 'M604 214 L624 204 L618 220 L604 228 Z', '#c8463a');
  box(scene, 0, 342, 640, 98, shade(scene, '#c08a55', '#a06f41'));
  line(scene, 'M0 372 H640 M0 408 H640 M120 342 V372 M380 342 V372 M250 372 V408 M520 372 V408 M90 408 V440 M400 408 V440', '#93643b', 1.6, { opacity: 0.6 });
  const beam = path(scene, 'M70 130 L250 130 L430 440 H150 Z', '#fff0b8', { opacity: 0.22 });
  return { scene, sky, sun, halo, beam };
}

export function mount(svg, watch) {
  const cue = cues(watch);
  const c = Object.fromEntries(watch.sentences.map((s) => [`c${s.p}${s.s}`, cue(`${s.p}:${s.s}`)]));
  const root = group(svg);

  const room = kitchen(root);
  const { scene } = room;
  const behind = person(scene, HANA);
  const bag = group(scene);
  path(bag, 'M-20 -44 L-15 -38 L-9 -44 L-3 -38 L3 -44 L9 -38 L15 -44 L20 -40 V0 H-20 Z', '#d9b685', { stroke: '#b18a58', 'stroke-width': 2 });
  const under = group(scene);
  const kitty = cat(under);
  const table = group(scene);
  path(table, 'M176 300 L166 432 H182 L194 300 Z M506 300 L518 432 H502 L488 300 Z', '#94623a');
  box(table, 148, 284, 384, 16, '#c98d55', { rx: 6 });
  box(table, 158, 298, 364, 12, '#a87342');
  const plate = group(table, { transform: 'translate(232 284)' });
  oval(plate, 0, -3, 40, 6, '#fbf7ee', { stroke: '#d8cfbd', 'stroke-width': 1.5 });
  const breadShape = (p) => { path(p, 'M-19 0 V-22 Q-26 -36 -10 -36 H10 Q26 -36 19 -22 V0 Z', '#d99a52'); return path(p, 'M-14 -4 V-23 Q-19 -31 -8 -31 H8 Q19 -31 14 -23 V-4 Z', '#fbe3b4'); };
  const plated = group(plate, { transform: 'translate(8 -4) rotate(-90) scale(0.42 1)' });
  breadShape(plated);
  const ghost = path(table, 'M-18 -32 H18 L14 -4 Q13 0 9 0 H-9 Q-13 0 -14 -4 Z', 'none', { stroke: '#b98d5c', 'stroke-width': 2.5, 'stroke-dasharray': '5 5' });
  const popper = group(scene);
  const peeker = cat(popper);
  const paw = group(scene);
  line(paw, 'M-14 132 Q14 70 0 4', '#eb9a45', 17);
  oval(paw, 0, 0, 11, 9, '#fff4e2');
  const dish = group(scene);
  path(dish, 'M-34 -14 H34 L26 4 H-26 Z', '#5b8bb8');
  oval(dish, 0, -14, 34, 6, '#3f6d97');
  const dishWater = oval(dish, 0, -13, 30, 4.4, '#a8d8ea');
  path(dish, 'M-9 -4 q8 -7 15 0 q-7 7 -15 0 M6 -4 l7 -5 v10 Z', '#fdf6e6');
  const front = person(scene, HANA);
  const bread = group(scene);
  breadShape(bread);
  const cup = redCup(scene);
  const flow = stream(scene);
  const pitcher = jug(scene);
  const shine = sparkles(scene, 7, 40);
  const huh = bubble(scene, 46, 42);
  const mark = el(huh.inside, 'text', { y: 11, 'font-size': 30, 'font-weight': 700, fill: '#3b322c', 'text-anchor': 'middle' });
  mark.textContent = '？';

  // The sink is its own little set, in front of Hana.
  const sink = group(root);
  box(sink, 0, 0, 640, 440, shade(sink, '#fdf0d6', '#f6dcae'));
  for (let x = 0; x < 640; x += 46) for (let y = 40; y < 300; y += 46) box(sink, x + 2, y + 2, 42, 42, '#fbf6ea', { rx: 4 });
  const washer = person(sink, HANA);
  const tap = group(sink);
  line(tap, 'M424 312 V190 Q424 160 392 160 Q364 160 364 188', '#9fb0b8', 13);
  line(tap, 'M438 238 h26', '#9fb0b8', 9);
  const rinse = stream(sink);
  const washed = redCup(sink);
  const suds = Array.from({ length: 13 }, (_, i) => oval(sink, 0, 0, 6 + (i % 4) * 3, 6 + (i % 4) * 3, '#ffffff', { opacity: 0.85, stroke: '#bfe0ea', 'stroke-width': 1.4 }));
  box(sink, 0, 322, 640, 18, '#c99561');
  path(sink, 'M224 322 H500 L486 352 H238 Z', '#c3d0d4');
  box(sink, 0, 340, 640, 100, '#8fb3a7');
  [30, 236, 442].forEach((x) => box(sink, x, 352, 180, 90, '#a3c4b8', { rx: 7 }));
  const curtain = box(svg, 0, 0, 640, 440, '#fff7e6');

  const cutDish = c.c30.start - 0.7;
  const cutSink = c.c32.start - 0.7;
  const cutEnd = c.c33.start - 0.6;
  const HOME = [392, 284]; // where the cup belongs
  const FLOOR = [300, 424]; // and where it goes

  return function draw(t) {
    const washing = t >= cutSink && t < cutEnd;
    const dishTime = t >= cutDish && t < cutSink;
    const ending = t >= cutEnd;
    fade(scene, washing ? 0 : 1);
    fade(sink, washing ? 1 : 0);
    fade(curtain, Math.max(1 - ramp(t, 0.1, 1.1), arc(t, cutDish - 0.35, cutDish + 0.35), arc(t, cutSink - 0.35, cutSink + 0.35), arc(t, cutEnd - 0.35, cutEnd + 0.35), ramp(t, watch.duration - 0.9, watch.duration - 0.1)));

    const rise = ramp(t, 0.4, c.c01.start + 1);
    room.sun.setAttribute('cx', 108 + rise * 20); room.sun.setAttribute('cy', 208 - rise * 118);
    room.halo.setAttribute('cx', 108 + rise * 20); room.halo.setAttribute('cy', 208 - rise * 118);
    room.sky.setAttribute('fill', rise > 0.6 ? '#bfe3ef' : '#ffd9a0');
    fade(room.beam, 0.05 + rise * 0.18);

    if (washing) {
      look(root, 320, 220, keys(t, [cutSink, 1], [cutEnd, 1.12]));
      const scrub = sway(t, 0.62);
      washer.pose(330, 474, {
        t, seed: 2, scale: 1.75, gazeX: 0.1, gazeY: 0.7, happy: 1, tilt: scrub * 2.5, left: [-6 + scrub * 3, -98], right: [32 - scrub * 6, -100 - scrub * 4],
      });
      washed.pose(352 + scrub * 5, 322, { r: scrub * 9, scale: 1.7 });
      rinse(368, 192, 280, t, 1);
      suds.forEach((s, i) => {
        const p = (t * 0.32 + i * 0.137) % 1;
        const lift = i % 3 === 0;
        s.setAttribute('cx', 270 + ((i * 53) % 190) + sway(t, 2.2, i * 0.2) * 6);
        s.setAttribute('cy', lift ? 312 - p * 150 : 314 - (i % 2) * 6);
        fade(s, lift ? 0.9 * Math.sin(Math.PI * p) : 0.9);
      });
      return;
    }

    // --- The camera follows the joke: up at the table, down under it.
    const low = c.c13.start + 1;
    look(root,
      ending ? 330 : dishTime ? 330 : keys(t, [0, 200], [c.c00.end, 200], [c.c01.start + 1, 320], [c.c02.end, 360], [c.c04.start, 330], [c.c04.start + 1, 330], [c.c10.start - 0.8, 330], [c.c10.start + 0.2, 330], [c.c11.start, 370], [c.c13.start, 330], [low + 0.6, 310], [c.c20.start - 0.2, 310], [c.c20.end, 318]),
      ending ? 230 : dishTime ? 330 : keys(t, [0, 140], [c.c00.end, 140], [c.c01.start + 1, 220], [c.c04.start, 230], [c.c04.start + 1, 400], [c.c10.start - 0.8, 400], [c.c10.start + 0.2, 220], [c.c13.start, 220], [low + 0.6, 400]),
      ending ? keys(t, [cutEnd, 1.25], [watch.duration, 1.42]) : dishTime ? keys(t, [cutDish, 1.15], [c.c31.start, 1.4], [cutSink, 1.65]) : keys(t, [0, 1.35], [c.c00.end, 1.35], [c.c01.start + 1, 1.12], [c.c02.end, 1.3], [c.c04.start, 1.2], [c.c04.start + 1, 1.7], [c.c10.start - 0.8, 1.7], [c.c10.start + 0.2, 1.2], [c.c11.start, 1.45], [c.c13.start, 1.25], [low + 0.6, 1.5], [c.c20.start, 1.5], [c.c20.end, 2.1], [c.c21.end, 2.2]));

    // --- Hana, behind the table.
    const enter = ramp(t, c.c01.start - 0.9, c.c01.start + 1.1);
    const hx = -40 + enter * 350;
    const took = c.c01.sfx.pop;
    const put = c.c02.sfx.tock;
    const pour = during(t, c.c03.sfx.pour, c.c03.sfx.pour + 1.5, 0.35);
    const lift = ramp(t, c.c03.start + 0.1, c.c03.sfx.pour - 0.2) * (1 - ramp(t, c.c03.sfx.pour + 1.9, c.c03.sfx.pour + 2.6));
    const eat = during(t, c.c10.start - 0.1, c.c10.end + 1.5, 0.5);
    const bite = eat * Math.max(0, sway(t, 1.5));
    const stoop = ending || dishTime ? 0 : ramp(t, c.c13.start + 0.4, low + 0.8);
    const puzzled = during(t, c.c11.start, c.c13.start + 1, 0.3);
    const show = ramp(t, took, took + 0.5) * (1 - ramp(t, put - 0.8, put));
    const boast = ending ? ramp(t, cutEnd + 0.3, c.c33.start + 0.4) : 0;

    // Hands are aimed in stage coordinates, then converted into Hana's own.
    const size = 1.1 - stoop * 0.15;
    const floorY = 372 + stoop * 36;
    const own = ([x, y]) => [(x - hx) / size, (y - floorY) / size];
    let hand = null;
    if (show > 0) hand = [keys(t, [took, hx + 6], [took + 0.5, hx + 58], [put - 0.9, hx + 58], [put, HOME[0] - 15]), keys(t, [took, 262], [took + 0.5, 222], [put - 0.9, 222], [put, HOME[1] - 16])];
    if (lift > 0) hand = [hx + 26 + 26 * lift, 290 - 74 * lift];
    if (puzzled > 0 && stoop === 0) hand = [hx + 26 + 4 * puzzled, 290 - 42 * puzzled];
    if (boast > 0) hand = [hx + 26 + 32 * boast, 290 - 64 * boast];
    behind.pose(hx, floorY, {
      scale: size,
      t,
      seed: 2,
      opacity: dishTime ? 0 : enter > 0.01 ? 1 : 0,
      walk: enter > 0.01 && enter < 0.99 ? t * 1.6 : 0,
      crouch: stoop * 1.25,
      lean: stoop * -38,
      gazeX: ending ? keys(t, [c.c33.end, 0], [c.c33.end + 0.5, 0.9]) : keys(t, [took, 0], [took + 0.4, 0.8], [c.c04.start, 0.7], [c.c10.start, -0.9], [c.c10.end + 1.6, -0.9], [c.c11.start, 1], [c.c12.end, 0.8], [low + 1, 0.9]),
      gazeY: eat ? 0 : 0.5,
      mouth: Math.max(talking(watch, 'hana', t), bite > 0.6 ? 0.5 : 0),
      shut: boast > 0.8 && t < c.c33.start + 1.4 && t > c.c33.start + 0.5,
      brow: puzzled + during(t, c.c20.start, c.c20.end),
      happy: puzzled > 0.3 ? -0.2 : 1,
      tilt: puzzled * 7 * (1 - stoop) + stoop * 24,
      right: hand && own(hand),
      left: eat > 0 ? own([hx - 28 + 12 * eat, 280 - eat * 34 - bite * 10]) : t < put - 0.8 ? own([hx - 34, 262]) : null,
    });
    const bagGone = 1 - ramp(t, put - 1.2, put - 0.6);
    fade(bag, enter > 0.01 && !ending && !dishTime ? bagGone : 0);
    place(bag, hx - 34, 285);
    fade(bread, eat);
    place(bread, hx - 26 + 12 * eat, 286 - eat * 34 - bite * 10, { r: -8, sx: 0.8 });
    fade(plated, eat > 0.4 || t > c.c10.end ? 0 : 1);

    // --- The jug.
    fade(pitcher, dishTime ? 1 : Math.min(1, lift * 3));
    const pourDish = during(t, c.c30.sfx.pour, c.c30.sfx.pour + 1.5, 0.35);
    if (dishTime) {
      const up = ramp(t, cutDish, c.c30.start + 0.8) * (1 - ramp(t, c.c30.sfx.pour + 1.8, c.c30.sfx.pour + 2.6));
      front.pose(208, 418, {
        t, seed: 2, crouch: 0.35, lean: 6, gazeX: 0.8, gazeY: 0.7, happy: 1, right: [26 + 44 * up, -76 - 18 * up], opacity: 1,
      });
      place(pitcher, 208 + 40 + 52 * up, 418 - 46 - 12 * up, { r: 0 + pourDish * -58 + 0, sx: -0.8, sy: 0.8 });
      if (pourDish > 0) place(pitcher, 284, 374, { r: pourDish * 52, sx: -0.8, sy: 0.8 });
      flow(322, 366, 402, t, pourDish);
    } else {
      front.pose(0, 0, { opacity: 0 });
      place(pitcher, hx + 58 + 28 * lift, 310 - 78 * lift, { r: pour * 50, sx: -0.8, sy: 0.8 });
      flow(HOME[0] + 3, HOME[1] - 84, HOME[1] - 32, t, pour);
    }
    fade(dish, dishTime ? 1 : 0);
    place(dish, 322, 418);
    fade(dishWater, dishTime ? ramp(t, c.c30.sfx.pour + 0.2, c.c30.sfx.pour + 1.6) * (1 - 0.6 * ramp(t, c.c31.start + 1, cutSink)) : 0);

    // --- The thief.
    const steal = ramp(t, c.c10.end + 0.3, c.c10.end + 0.9);
    const drag = ramp(t, c.c10.end + 1, c.c10.end + 1.7);
    fade(paw, !dishTime && !ending && steal > 0 && drag < 1 ? 1 : 0);
    place(paw, HOME[0] + 24 + drag * 134, HOME[1] + 40 - steal * 52 + ramp(t, c.c10.end + 1.45, c.c10.end + 1.7) * 90, { r: -16 });

    const drinkCup = during(t, c.c21.start + 0.7, c.c21.end + 1.6, 0.4);
    const drinkDish = during(t, c.c31.start + 0.4, cutSink, 0.4);
    const lap = Math.max(drinkCup, drinkDish) * (0.5 + 0.5 * sway(t, 0.42));
    fade(under, ending ? 0 : 1);
    kitty.pose(dishTime ? 416 : 372, dishTime ? 422 : 426, {
      t,
      headX: dishTime ? -drinkDish * 22 : -drinkCup * 16,
      headY: dishTime ? drinkDish * 30 : -4 + drinkCup * 16,
      tilt: during(t, c.c04.start + 1, c.c10.start - 0.6) * 9 * sway(t, 2.4),
      lick: lap,
      shut: Math.max(drinkCup, drinkDish) > 0.6,
      scale: dishTime ? 1.05 : 0.95,
    });

    // --- The cup itself.
    const full = ramp(t, c.c03.sfx.pour + 0.2, c.c03.sfx.pour + 1.5);
    if (ending) {
      cup.pose(hx + 26 + 32 * boast + 8, 290 - 64 * boast + 12, { scale: 1.05, water: 0 });
      fade(cup.node, ramp(t, cutEnd, cutEnd + 0.2));
    } else if (dishTime) {
      cup.pose(HOME[0] + 60, HOME[1], { water: 0 });
      fade(cup.node, 1);
    } else if (t < put) {
      cup.pose((hand ? hand[0] : hx) + 15, (hand ? hand[1] : 262) + 16);
      fade(cup.node, ramp(t, took - 0.05, took + 0.1));
      if (t > put - 0.1) cup.pose(HOME[0], HOME[1]);
    } else if (t < c.c10.end + 1.75) {
      cup.pose(HOME[0] + drag * 134, HOME[1] + ramp(t, c.c10.end + 1.5, c.c10.end + 1.75) * 60, { water: full, r: drag * 6 });
      fade(cup.node, 1);
    } else {
      cup.pose(FLOOR[0] + 24, FLOOR[1], { water: 1 - 0.7 * ramp(t, c.c21.start + 1, c.c21.end + 1.6) });
      fade(cup.node, t > c.c13.start ? 1 : 0);
    }
    fade(ghost, during(t, c.c11.start, c.c13.start, 0.3) * (0.6 + 0.4 * sway(t, 1)));
    place(ghost, HOME[0], HOME[1]);
    huh.pose(hx + 46, 186, during(t, c.c12.start, c.c12.end, 0.2));
    shine.pose(...(ending ? [hx + 66, 222] : [FLOOR[0] + 24, FLOOR[1] - 16]), t, ending ? during(t, c.c33.start, c.c33.said[0][2], 0.3) : during(t, c.c20.start, c.c20.end + 0.4, 0.3));
    fade(plate, dishTime ? 0 : 1);

    // --- And the last word: two ears, two eyes, one paw over the table's edge.
    const peek = ending ? clamp(ramp(t, c.c33.said[1][1], c.c33.end - 0.4)) : 0;
    fade(popper, peek);
    peeker.pose(478, 340 - peek * 30, { t, peeking: true, tilt: -6 * peek, paw: ramp(t, c.c33.end, c.c33.end + 0.6) * (1 + 0.3 * sway(t, 0.8)) });
  };
}
