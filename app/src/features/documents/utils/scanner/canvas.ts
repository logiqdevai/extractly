import { defaultQuad, detectDocumentQuad, enhance, outputSize, scaleQuad, toGray, warpPerspective, type Quad } from "./geometry";
import { t } from "@/i18n";

/** Longest side used for page detection; small is fast and good enough to find edges. */
const DETECT_SIDE = 360;

export function createCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

function context2d(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error(t("batches:scanner.errors.noCanvas"));
  return context;
}

/** Copies a video frame or image into a canvas at its full size. */
export function snapshot(source: HTMLVideoElement | HTMLImageElement | ImageBitmap, maxSide = 3000): HTMLCanvasElement {
  const width = source instanceof HTMLVideoElement ? source.videoWidth : source.width;
  const height = source instanceof HTMLVideoElement ? source.videoHeight : source.height;
  const scale = Math.min(1, maxSide / Math.max(width, height, 1));
  const canvas = createCanvas(Math.round(width * scale), Math.round(height * scale));
  context2d(canvas).drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas;
}

/** Finds the page corners in a photo, or a slightly inset rectangle when no page stands out. */
export function findPage(canvas: HTMLCanvasElement): Quad {
  const scale = Math.min(1, DETECT_SIDE / Math.max(canvas.width, canvas.height));
  const small = createCanvas(Math.max(1, Math.round(canvas.width * scale)), Math.max(1, Math.round(canvas.height * scale)));
  const context = context2d(small);
  context.drawImage(canvas, 0, 0, small.width, small.height);
  const pixels = context.getImageData(0, 0, small.width, small.height);
  const quad = detectDocumentQuad(toGray(pixels.data, small.width, small.height));
  return quad ? scaleQuad(quad, 1 / scale) : defaultQuad(canvas.width, canvas.height);
}

/** Straightens the page and optionally cleans it up for reading. */
export function cropPage(canvas: HTMLCanvasElement, quad: Quad, improve: boolean): HTMLCanvasElement {
  const source = context2d(canvas).getImageData(0, 0, canvas.width, canvas.height);
  const { width, height } = outputSize(quad);
  let pixels = warpPerspective({ data: source.data, width: canvas.width, height: canvas.height }, quad, width, height);
  if (improve) pixels = enhance(pixels);
  const out = createCanvas(width, height);
  context2d(out).putImageData(new ImageData(new Uint8ClampedArray(pixels), width, height), 0, 0);
  return out;
}

/** Rotates a canvas by 90° steps (clockwise when `turns` is positive). */
export function rotate(canvas: HTMLCanvasElement, turns: number): HTMLCanvasElement {
  const quarter = ((turns % 4) + 4) % 4;
  if (quarter === 0) return canvas;
  const swap = quarter % 2 === 1;
  const out = createCanvas(swap ? canvas.height : canvas.width, swap ? canvas.width : canvas.height);
  const context = context2d(out);
  context.translate(out.width / 2, out.height / 2);
  context.rotate((quarter * Math.PI) / 2);
  context.drawImage(canvas, -canvas.width / 2, -canvas.height / 2);
  return out;
}

export function toBlob(canvas: HTMLCanvasElement, type = "image/jpeg", quality = 0.85): Promise<Blob> {
  return new Promise((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error(t("batches:scanner.errors.saveFailed")))), type, quality));
}

/** Loads a picked photo (from the file input fallback) into a canvas. */
export async function canvasFromFile(file: File): Promise<HTMLCanvasElement> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  try {
    return snapshot(bitmap);
  } finally {
    bitmap.close();
  }
}

/** A4 width in PDF points; pages keep their own aspect ratio. */
const PAGE_WIDTH = 595.28;

/** Joins scanned pages into one PDF, in memory. */
export async function pagesToPdf(pages: Blob[], fileName: string): Promise<File> {
  // Loaded only when someone actually scans, to keep the main bundle small.
  const { PDFDocument } = await import("pdf-lib");
  const pdf = await PDFDocument.create();
  pdf.setProducer("Extractly scanner");
  for (const page of pages) {
    const image = await pdf.embedJpg(await page.arrayBuffer());
    const height = (image.height / image.width) * PAGE_WIDTH;
    pdf.addPage([PAGE_WIDTH, height]).drawImage(image, { x: 0, y: 0, width: PAGE_WIDTH, height });
  }
  const bytes = await pdf.save();
  return new File([bytes as BlobPart], fileName, { type: "application/pdf" });
}

export function scanFileName(date = new Date()) {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `scan-${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}.pdf`;
}
