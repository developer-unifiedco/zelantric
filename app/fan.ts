import { MathUtils } from "three";

const { clamp, damp, degToRad, euclideanModulo, smoothstep } = MathUtils;

// Slot zero is the leftmost print at rest. Extra prints circulate behind the aperture.
export const prints = [
  "lindenhof", "trail", "heidmeier", "polar", "automotive", "praxis",
  "residence", "hospitality", "advisory", "pinzutu", "aviation", "anthea",
  "polago", "singer", "halftime", "castello", "haidar", "seventi",
  "refugium", "confer", "kaleo", "calveo", "stillpoint", "meridian",
];

export const entrance = 3;
// Spread the mobile selection across the same original collection.
const mobileOrder = [0, 2, 4, 6, 7, 8, 9, 13, 15, 1, 3, 5, 11, 10, 12, 14];

export function createMotion() {
  return {
    elapsed: 0,
    drift: 0,
    turn: 0,
    previous: 0,
    lean: 0,
    lifts: prints.map(() => 0),
  };
}

export type Motion = ReturnType<typeof createMotion>;

export function advance(state: Motion, delta: number, progress: number, hover: number) {
  const before = state.elapsed;
  state.elapsed = Math.min(entrance, before + delta);
  state.drift += 1.5 * Math.max(0, before + delta - entrance);

  const speed = delta > 0 ? (progress - state.previous) / delta : 0;
  state.previous = progress;
  state.turn = damp(state.turn, 60 * progress, 4, delta);
  state.lean = damp(state.lean, clamp(speed * 8, -8, 8), 4, delta);
  for (let i = 0; i < state.lifts.length; i++) {
    state.lifts[i] = damp(state.lifts[i], i === hover ? 1 : 0, 4, delta);
  }
}

// Top and bottom of the exposed spine in a 660 × 410 composition.
// The spines converge at the bend and separate again towards the lower right.
const spines = [
  [-22, 80, 203, 243], [11, 99, 260, 268], [43, 110, 267, 273],
  [79, 111, 268, 276], [119, 94, 269, 279], [158, 82, 270, 290],
  [199, 72, 271, 298], [242, 61, 273, 305], [290, 64, 277, 310],
  [350, 64, 283, 316], [417, 77, 292, 325], [481, 92, 304, 332],
  [542, 118, 317, 338], [603, 153, 339, 340], [664, 196, 375, 339],
  [723, 255, 424, 335], [770, 311, 476, 328], [817, 378, 539, 321],
];

function spineAt(position: number) {
  const i = Math.min(Math.floor(position), spines.length - 2);
  const t = position - i;
  const a = spines[Math.max(0, i - 1)];
  const b = spines[i];
  const c = spines[i + 1];
  const d = spines[Math.min(spines.length - 1, i + 2)];
  return b.map((v, k) => {
    const delta = c[k] - v;
    const start = (c[k] - a[k]) / 2;
    const end = (d[k] - v) / 2;
    return v + t * (start + t * (3 * delta - 2 * start - end + t * (start + end - 2 * delta)));
  });
}

export function wheelSlot(index: number, state: Motion, mobile: boolean, aspect = 660 / 410) {
  const last = mobile ? 8 : 15;
  const step = 120 / last;
  const travel = (state.turn + state.drift) / step;
  const start = mobile && index < mobileOrder.length ? mobileOrder.indexOf(index) : index;
  const slot = euclideanModulo(start + travel + 2, prints.length) - 2;
  if (slot <= -1 || slot >= last + 1) return null;

  // The lag travels with the print even if the visitor scrolls during the sweep.
  const delay = start > last ? 0 : start * 0.06;
  const t = clamp((state.elapsed - delay) / (entrance - last * 0.06), 0, 1);
  const sweep = degToRad(60 * (1 - t) ** 3);
  const layer = slot / last;
  const [topX, topY, bottomX, bottomY] = spineAt(clamp(1 + 15 * layer, 0, spines.length - 1));
  const width = mobile ? 1 : clamp(aspect / (660 / 410), 0.82, 1.3);
  const x = ((topX + bottomX) / 2 - 396) * width / 410;
  const y = 1 - (topY + bottomY) / 820;
  const dx = (topX - bottomX) * width;
  const dy = bottomY - topY;
  const angle = Math.atan2(dx, dy) + sweep;
  const pitch = degToRad(16 - 11 * layer);
  const scale = Math.hypot(dx, dy) / (410 * Math.cos(pitch));
  const lift = scale * 0.105 * state.lifts[index];
  const opacity = smoothstep(Math.min(slot + 1, last + 1 - slot), 0, 1);
  return {
    x: x * Math.cos(sweep) + y * Math.sin(sweep) + Math.sin(angle) * lift,
    y: y * Math.cos(sweep) - x * Math.sin(sweep) + Math.cos(angle) * lift,
    z: (layer - 0.5) * 1.25,
    scale, angle, pitch, opacity, lift,
    yaw: degToRad(40 + state.lean),
  };
}
