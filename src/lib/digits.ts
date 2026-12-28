import samples from '../data/optdigits.txt?raw';

export type Point = [number, number];
export type Stroke = Point[];
type Example = { pixels: number[]; label: number };

// Alpaydin & Kaynak (1998), Optical Recognition of Handwritten Digits.
// https://doi.org/10.24432/C50P49 · CC BY 4.0 https://creativecommons.org/licenses/by/4.0/
// Re-encode each integer of optdigits.tra as one base-17 character, preserving row order.
// Only the training split is searched for neighbors.
export const training = samples
  .trim()
  .split('\n')
  .map((row): Example => ({
    pixels: Array.from(row.slice(0, 64), (cell) => parseInt(cell, 17)),
    label: Number(row[64]),
  }));

// Quadratic curves on the same 256-unit square used by the drawing pad.
function curve(start: Point, ...segments: [number, number, number, number][]): Stroke {
  const line = [start];
  for (const [cx, cy, x, y] of segments) {
    const [x0, y0] = line[line.length - 1];
    for (let i = 1; i <= 20; i++) {
      const t = i / 20,
        s = 1 - t;
      line.push([s * s * x0 + 2 * s * t * cx + t * t * x, s * s * y0 + 2 * s * t * cy + t * t * y]);
    }
  }
  return line;
}

const three = curve(
  [77, 60],
  [107, 31, 150, 39],
  [203, 54, 161, 101],
  [145, 116, 113, 122],
  [170, 116, 179, 151],
  [190, 193, 140, 213],
  [95, 226, 70, 192],
);
const close = curve([77, 60], [50, 94, 113, 122], [41, 159, 70, 192]);
export const drawings: Record<string, Stroke[]> = {
  three: [three],
  eight: [three, close],
  one: [
    [
      [82, 91],
      [143, 38],
      [128, 220],
    ],
  ],
  seven: [
    [
      [62, 51],
      [190, 41],
      [103, 215],
    ],
  ],
};

// Rasterize independently of display size, zoom, antialiasing and device pixel ratio.
// Each cell counts lit pixels in a 4×4 patch, matching the UCI representation.
export function rasterize(lines: Stroke[]) {
  let left = 256,
    right = 0,
    top = 256,
    bottom = 0;
  for (const line of lines)
    for (const [x, y] of line) {
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  const width = right - left,
    height = bottom - top;
  if (height < 18 || width > height * 2) return null;
  const bitmap = new Uint8Array(32 * 32);
  const scaleX = Math.min(17 / Math.max(width, 1), 36 / height);
  const scaleY = 27 / height;
  const radius = 2.9;
  function stamp(x: number, y: number) {
    for (let j = Math.max(0, Math.floor(y - radius)); j <= Math.min(31, y + radius); j++) {
      for (let i = Math.max(0, Math.floor(x - radius)); i <= Math.min(31, x + radius); i++) {
        if ((x - i) ** 2 + (y - j) ** 2 <= radius ** 2) bitmap[j * 32 + i] = 1;
      }
    }
  }
  for (const line of lines) {
    let last: Point | undefined;
    for (const [x, y] of line) {
      const a = (x - left - width / 2) * scaleX + 15.5,
        b = (y - top) * scaleY + 2;
      const [u, v] = last ?? [a, b];
      const steps = Math.max(1, Math.ceil(Math.hypot(a - u, b - v) * 2));
      for (let i = 1; i <= steps; i++) stamp(u + ((a - u) * i) / steps, v + ((b - v) * i) / steps);
      last = [a, b];
    }
  }
  const cells = Array<number>(64).fill(0);
  bitmap.forEach((value, i) => {
    cells[Math.floor(i / 128) * 8 + Math.floor((i % 32) / 4)] += value;
  });
  return cells;
}

export function classifyDigit(pixels: number[]) {
  const neighbors: (Example & { distance: number })[] = [];
  for (const example of training) {
    let distance = 0;
    for (let i = 0; i < 64; i++) distance += (pixels[i] - example.pixels[i]) ** 2;
    if (neighbors.length === 5 && distance >= neighbors[4].distance) continue;
    neighbors.push({ ...example, distance });
    neighbors.sort((a, b) => a.distance - b.distance);
    if (neighbors.length > 5) neighbors.pop();
  }
  const votes = Array<number>(10).fill(0);
  for (const item of neighbors) votes[item.label]++;
  const count = Math.max(...votes);
  const digit = count >= 3 ? votes.indexOf(count) : null;
  return { neighbors, count, digit };
}

export function recognize(lines: Stroke[]) {
  const pixels = rasterize(lines);
  return pixels && classifyDigit(pixels);
}

// A single held-out input for the error walkthrough. optdigits.tes, row 1492 (1-based).
export const counterexample = {
  pixels: Array.from('0029dc2001ed7a6000d81770003dee000000ff1000095850000d4d20000df600', (v) => parseInt(v, 17)),
  label: 8,
};
