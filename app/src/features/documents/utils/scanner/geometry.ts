/**
 * Image geometry for the document scanner. Everything runs in the browser on pixel arrays;
 * nothing here touches the network or storage.
 */

export interface Point {
  x: number;
  y: number;
}

/** Corners in order: top-left, top-right, bottom-right, bottom-left. */
export type Quad = [Point, Point, Point, Point];

export interface GrayImage {
  width: number;
  height: number;
  data: Uint8ClampedArray;
}

/** RGBA → luminance. */
export function toGray(rgba: Uint8ClampedArray, width: number, height: number): GrayImage {
  const data = new Uint8ClampedArray(width * height);
  for (let i = 0, p = 0; i < data.length; i += 1, p += 4) {
    data[i] = (rgba[p] * 299 + rgba[p + 1] * 587 + rgba[p + 2] * 114) / 1000;
  }
  return { width, height, data };
}

/** 3×3 box blur, to stop paper texture and noise from splitting the page into pieces. */
export function boxBlur(image: GrayImage): GrayImage {
  const { width, height, data } = image;
  const out = new Uint8ClampedArray(data.length);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      let sum = 0;
      let count = 0;
      for (let dy = -1; dy <= 1; dy += 1) {
        const yy = y + dy;
        if (yy < 0 || yy >= height) continue;
        for (let dx = -1; dx <= 1; dx += 1) {
          const xx = x + dx;
          if (xx < 0 || xx >= width) continue;
          sum += data[yy * width + xx];
          count += 1;
        }
      }
      out[y * width + x] = sum / count;
    }
  }
  return { width, height, data: out };
}

/** Otsu's method: the gray level that best separates two classes (paper vs. background). */
export function otsuThreshold(data: Uint8ClampedArray): number {
  const histogram = new Array<number>(256).fill(0);
  for (let i = 0; i < data.length; i += 1) histogram[data[i]] += 1;
  const total = data.length;
  let sumAll = 0;
  for (let level = 0; level < 256; level += 1) sumAll += level * histogram[level];

  let sumBackground = 0;
  let weightBackground = 0;
  let best = 0;
  let threshold = 127;
  for (let level = 0; level < 256; level += 1) {
    weightBackground += histogram[level];
    if (weightBackground === 0) continue;
    const weightForeground = total - weightBackground;
    if (weightForeground === 0) break;
    sumBackground += level * histogram[level];
    const meanBackground = sumBackground / weightBackground;
    const meanForeground = (sumAll - sumBackground) / weightForeground;
    const between = weightBackground * weightForeground * (meanBackground - meanForeground) ** 2;
    if (between > best) {
      best = between;
      threshold = level;
    }
  }
  return threshold;
}

/** Pixels of the largest 4-connected region where `mask` is 1. */
export function largestComponent(mask: Uint8Array, width: number): Int32Array {
  const labels = new Int32Array(mask.length).fill(-1);
  const stack = new Int32Array(mask.length);
  let bestPixels = new Int32Array(0);

  for (let start = 0; start < mask.length; start += 1) {
    if (!mask[start] || labels[start] !== -1) continue;
    const pixels: number[] = [];
    let top = 0;
    stack[top++] = start;
    labels[start] = start;
    while (top > 0) {
      const index = stack[--top];
      pixels.push(index);
      const x = index % width;
      const neighbours = [x > 0 ? index - 1 : -1, x < width - 1 ? index + 1 : -1, index >= width ? index - width : -1, index < mask.length - width ? index + width : -1];
      for (const next of neighbours) {
        if (next >= 0 && mask[next] && labels[next] === -1) {
          labels[next] = start;
          stack[top++] = next;
        }
      }
    }
    if (pixels.length > bestPixels.length) bestPixels = Int32Array.from(pixels);
  }
  return bestPixels;
}

/** The four extreme corners of a set of pixel indexes. */
export function cornersOf(pixels: Int32Array, width: number): Quad {
  let tl = { x: 0, y: 0, score: Infinity };
  let br = { x: 0, y: 0, score: -Infinity };
  let tr = { x: 0, y: 0, score: -Infinity };
  let bl = { x: 0, y: 0, score: Infinity };
  for (let i = 0; i < pixels.length; i += 1) {
    const x = pixels[i] % width;
    const y = (pixels[i] - x) / width;
    const sum = x + y;
    const diff = x - y;
    if (sum < tl.score) tl = { x, y, score: sum };
    if (sum > br.score) br = { x, y, score: sum };
    if (diff > tr.score) tr = { x, y, score: diff };
    if (diff < bl.score) bl = { x, y, score: diff };
  }
  return [
    { x: tl.x, y: tl.y },
    { x: tr.x, y: tr.y },
    { x: br.x, y: br.y },
    { x: bl.x, y: bl.y },
  ];
}

/** Shoelace area of a quad. */
export function quadArea(quad: Quad): number {
  let area = 0;
  for (let i = 0; i < 4; i += 1) {
    const a = quad[i];
    const b = quad[(i + 1) % 4];
    area += a.x * b.y - b.x * a.y;
  }
  return Math.abs(area) / 2;
}

/** A rectangle a little inside the image edges, used when no page is found. */
export function defaultQuad(width: number, height: number, inset = 0.08): Quad {
  const dx = width * inset;
  const dy = height * inset;
  return [
    { x: dx, y: dy },
    { x: width - dx, y: dy },
    { x: width - dx, y: height - dy },
    { x: dx, y: height - dy },
  ];
}

/**
 * Finds the page in a gray image: Otsu threshold → largest bright region → its corners.
 * Returns `null` if nothing page-like covers at least `minAreaRatio` of the frame.
 */
export function detectDocumentQuad(image: GrayImage, minAreaRatio = 0.15): Quad | null {
  const { width, height } = image;
  const blurred = boxBlur(image);
  const threshold = otsuThreshold(blurred.data);
  const mask = new Uint8Array(width * height);
  for (let i = 0; i < mask.length; i += 1) mask[i] = blurred.data[i] > threshold ? 1 : 0;
  const pixels = largestComponent(mask, width);
  if (pixels.length < width * height * minAreaRatio) return null;
  const quad = cornersOf(pixels, width);
  if (quadArea(quad) < width * height * minAreaRatio) return null;
  return quad;
}

export function scaleQuad(quad: Quad, factor: number): Quad {
  return quad.map((point) => ({ x: point.x * factor, y: point.y * factor })) as Quad;
}

function distance(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/** Output size for a straightened page, keeping the longest side under `maxSide`. */
export function outputSize(quad: Quad, maxSide = 2000): { width: number; height: number } {
  const [tl, tr, br, bl] = quad;
  let width = Math.max(distance(tl, tr), distance(bl, br));
  let height = Math.max(distance(tl, bl), distance(tr, br));
  const scale = Math.min(1, maxSide / Math.max(width, height, 1));
  width = Math.max(1, Math.round(width * scale));
  height = Math.max(1, Math.round(height * scale));
  return { width, height };
}

/** Solves A·x = b (n×n) by Gaussian elimination with partial pivoting. */
function solve(matrix: number[][], vector: number[]): number[] {
  const n = vector.length;
  const a = matrix.map((row, i) => [...row, vector[i]]);
  for (let col = 0; col < n; col += 1) {
    let pivot = col;
    for (let row = col + 1; row < n; row += 1) if (Math.abs(a[row][col]) > Math.abs(a[pivot][col])) pivot = row;
    if (Math.abs(a[pivot][col]) < 1e-12) throw new Error("Corners are in a line");
    [a[col], a[pivot]] = [a[pivot], a[col]];
    for (let row = 0; row < n; row += 1) {
      if (row === col) continue;
      const factor = a[row][col] / a[col][col];
      for (let k = col; k <= n; k += 1) a[row][k] -= factor * a[col][k];
    }
  }
  return a.map((row, i) => row[n] / row[i]);
}

/**
 * The 3×3 homography (as 9 numbers, h[8] = 1) that maps each `from[i]` to `to[i]`.
 */
export function homography(from: Quad, to: Quad): number[] {
  const matrix: number[][] = [];
  const vector: number[] = [];
  for (let i = 0; i < 4; i += 1) {
    const { x, y } = from[i];
    const { x: u, y: v } = to[i];
    matrix.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    vector.push(u);
    matrix.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    vector.push(v);
  }
  return [...solve(matrix, vector), 1];
}

export function applyHomography(h: number[], point: Point): Point {
  const w = h[6] * point.x + h[7] * point.y + h[8];
  return { x: (h[0] * point.x + h[1] * point.y + h[2]) / w, y: (h[3] * point.x + h[4] * point.y + h[5]) / w };
}

/**
 * Straightens the region inside `quad` of an RGBA image into a `width`×`height` rectangle
 * (bilinear sampling).
 */
export function warpPerspective(source: { data: Uint8ClampedArray; width: number; height: number }, quad: Quad, width: number, height: number): Uint8ClampedArray {
  const target: Quad = [
    { x: 0, y: 0 },
    { x: width - 1, y: 0 },
    { x: width - 1, y: height - 1 },
    { x: 0, y: height - 1 },
  ];
  // Map each output pixel back into the source.
  const h = homography(target, quad);
  const out = new Uint8ClampedArray(width * height * 4);
  const { data, width: sw, height: sh } = source;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const w = h[6] * x + h[7] * y + h[8];
      const sx = Math.min(Math.max((h[0] * x + h[1] * y + h[2]) / w, 0), sw - 1);
      const sy = Math.min(Math.max((h[3] * x + h[4] * y + h[5]) / w, 0), sh - 1);
      const x0 = Math.floor(sx);
      const y0 = Math.floor(sy);
      const x1 = Math.min(x0 + 1, sw - 1);
      const y1 = Math.min(y0 + 1, sh - 1);
      const fx = sx - x0;
      const fy = sy - y0;
      const o = (y * width + x) * 4;
      for (let c = 0; c < 4; c += 1) {
        const top = data[(y0 * sw + x0) * 4 + c] * (1 - fx) + data[(y0 * sw + x1) * 4 + c] * fx;
        const bottom = data[(y1 * sw + x0) * 4 + c] * (1 - fx) + data[(y1 * sw + x1) * 4 + c] * fx;
        out[o + c] = top * (1 - fy) + bottom * fy;
      }
    }
  }
  return out;
}

/**
 * Makes a scan easier to read: grayscale, then stretch contrast so the paper is white and the ink dark
 * (ignoring the brightest and darkest 1%).
 */
export function enhance(rgba: Uint8ClampedArray): Uint8ClampedArray {
  const pixels = rgba.length / 4;
  const gray = new Uint8ClampedArray(pixels);
  const histogram = new Array<number>(256).fill(0);
  for (let i = 0, p = 0; i < pixels; i += 1, p += 4) {
    const value = (rgba[p] * 299 + rgba[p + 1] * 587 + rgba[p + 2] * 114) / 1000;
    gray[i] = value;
    histogram[gray[i]] += 1;
  }
  const cut = pixels * 0.01;
  let low = 0;
  let high = 255;
  for (let seen = 0; low < 255 && seen + histogram[low] <= cut; low += 1) seen += histogram[low];
  for (let seen = 0; high > 0 && seen + histogram[high] <= cut; high -= 1) seen += histogram[high];
  const range = Math.max(high - low, 1);
  const out = new Uint8ClampedArray(rgba.length);
  for (let i = 0, p = 0; i < pixels; i += 1, p += 4) {
    const value = ((gray[i] - low) * 255) / range;
    out[p] = out[p + 1] = out[p + 2] = value;
    out[p + 3] = 255;
  }
  return out;
}

/** Keeps a dragged corner inside the image. */
export function clampPoint(point: Point, width: number, height: number): Point {
  return { x: Math.min(Math.max(point.x, 0), width), y: Math.min(Math.max(point.y, 0), height) };
}

/** True if the corners still form a convex shape in clockwise order (so the warp makes sense). */
export function isConvexQuad(quad: Quad): boolean {
  let sign = 0;
  for (let i = 0; i < 4; i += 1) {
    const a = quad[i];
    const b = quad[(i + 1) % 4];
    const c = quad[(i + 2) % 4];
    const cross = (b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x);
    if (Math.abs(cross) < 1e-9) return false;
    const current = Math.sign(cross);
    if (sign === 0) sign = current;
    else if (current !== sign) return false;
  }
  return true;
}
