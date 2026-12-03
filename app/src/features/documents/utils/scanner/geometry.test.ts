import { describe, expect, it } from "vitest";
import {
  applyHomography,
  cornersOf,
  defaultQuad,
  detectDocumentQuad,
  enhance,
  homography,
  isConvexQuad,
  largestComponent,
  otsuThreshold,
  outputSize,
  quadArea,
  toGray,
  warpPerspective,
  type GrayImage,
  type Quad,
} from "./geometry";

/** Dark background with a bright, slightly rotated "page". */
function photoWithPage(width: number, height: number, page: Quad): GrayImage {
  const data = new Uint8ClampedArray(width * height).fill(40);
  const inside = (x: number, y: number) => {
    // Point-in-convex-polygon: same side of every edge.
    let sign = 0;
    for (let i = 0; i < 4; i += 1) {
      const a = page[i];
      const b = page[(i + 1) % 4];
      const cross = (b.x - a.x) * (y - a.y) - (b.y - a.y) * (x - a.x);
      const s = Math.sign(cross);
      if (s === 0) continue;
      if (sign === 0) sign = s;
      else if (s !== sign) return false;
    }
    return true;
  };
  for (let y = 0; y < height; y += 1) for (let x = 0; x < width; x += 1) if (inside(x, y)) data[y * width + x] = 230;
  return { width, height, data };
}

describe("otsuThreshold", () => {
  it("splits two clear groups of brightness", () => {
    const data = new Uint8ClampedArray([...Array(50).fill(30), ...Array(50).fill(220)]);
    const threshold = otsuThreshold(data);
    expect(threshold).toBeGreaterThanOrEqual(30);
    expect(threshold).toBeLessThan(220);
  });
});

describe("largestComponent / cornersOf", () => {
  it("keeps only the biggest region and finds its corners", () => {
    const width = 10;
    // A 2x2 blob at the top-left and a 4x3 block at the bottom-right.
    const mask = new Uint8Array(100);
    [0, 1, 10, 11].forEach((i) => (mask[i] = 1));
    for (let y = 5; y < 8; y += 1) for (let x = 4; x < 8; x += 1) mask[y * width + x] = 1;
    const pixels = largestComponent(mask, width);
    expect(pixels.length).toBe(12);
    expect(cornersOf(pixels, width)).toEqual([
      { x: 4, y: 5 },
      { x: 7, y: 5 },
      { x: 7, y: 7 },
      { x: 4, y: 7 },
    ]);
  });
});

describe("detectDocumentQuad", () => {
  it("finds the corners of a tilted page within a few pixels", () => {
    const page: Quad = [
      { x: 60, y: 40 },
      { x: 250, y: 55 },
      { x: 235, y: 300 },
      { x: 45, y: 285 },
    ];
    const quad = detectDocumentQuad(photoWithPage(300, 340, page));
    expect(quad).not.toBeNull();
    quad!.forEach((corner, index) => {
      expect(Math.abs(corner.x - page[index].x)).toBeLessThanOrEqual(4);
      expect(Math.abs(corner.y - page[index].y)).toBeLessThanOrEqual(4);
    });
  });

  it("gives up when nothing page-like is in the frame", () => {
    const image: GrayImage = { width: 100, height: 100, data: new Uint8ClampedArray(10_000).fill(40) };
    image.data[5050] = 250;
    expect(detectDocumentQuad(image)).toBeNull();
  });
});

describe("homography", () => {
  it("maps each corner onto its target", () => {
    const from: Quad = [
      { x: 10, y: 20 },
      { x: 200, y: 5 },
      { x: 220, y: 300 },
      { x: 0, y: 280 },
    ];
    const to: Quad = [
      { x: 0, y: 0 },
      { x: 100, y: 0 },
      { x: 100, y: 150 },
      { x: 0, y: 150 },
    ];
    const h = homography(from, to);
    from.forEach((point, index) => {
      const mapped = applyHomography(h, point);
      expect(mapped.x).toBeCloseTo(to[index].x, 6);
      expect(mapped.y).toBeCloseTo(to[index].y, 6);
    });
  });

  it("rejects corners that lie on one line", () => {
    const line: Quad = [
      { x: 0, y: 0 },
      { x: 1, y: 1 },
      { x: 2, y: 2 },
      { x: 3, y: 3 },
    ];
    expect(() => homography(line, defaultQuad(10, 10))).toThrow();
  });
});

describe("warpPerspective", () => {
  it("copies an axis-aligned region unchanged", () => {
    // 4x4 RGBA image whose red channel encodes the pixel index.
    const source = new Uint8ClampedArray(4 * 4 * 4);
    for (let i = 0; i < 16; i += 1) {
      source[i * 4] = i * 10;
      source[i * 4 + 3] = 255;
    }
    const quad: Quad = [
      { x: 1, y: 1 },
      { x: 2, y: 1 },
      { x: 2, y: 2 },
      { x: 1, y: 2 },
    ];
    const out = warpPerspective({ data: source, width: 4, height: 4 }, quad, 2, 2);
    expect([out[0], out[4], out[8], out[12]]).toEqual([50, 60, 90, 100]);
  });
});

describe("helpers", () => {
  it("sizes the output from the longest edges and caps it", () => {
    const quad = defaultQuad(1000, 2000, 0);
    expect(outputSize(quad, 5000)).toEqual({ width: 1000, height: 2000 });
    expect(outputSize(quad, 1000)).toEqual({ width: 500, height: 1000 });
  });

  it("measures area and convexity", () => {
    const square = defaultQuad(10, 10, 0);
    expect(quadArea(square)).toBe(100);
    expect(isConvexQuad(square)).toBe(true);
    const folded: Quad = [square[0], square[2], square[1], square[3]];
    expect(isConvexQuad(folded)).toBe(false);
  });

  it("stretches contrast to full black and white", () => {
    const rgba = new Uint8ClampedArray(4 * 200);
    for (let i = 0; i < 200; i += 1) {
      const value = i < 100 ? 90 : 160;
      rgba.set([value, value, value, 255], i * 4);
    }
    const out = enhance(rgba);
    expect(out[0]).toBe(0);
    expect(out[199 * 4]).toBe(255);
  });

  it("converts RGBA to gray", () => {
    const gray = toGray(new Uint8ClampedArray([255, 255, 255, 255, 0, 0, 0, 255]), 2, 1);
    expect(Array.from(gray.data)).toEqual([255, 0]);
  });
});
