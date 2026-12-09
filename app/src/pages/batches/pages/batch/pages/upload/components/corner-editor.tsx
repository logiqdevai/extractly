import { useTranslation } from "react-i18next";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { clampPoint, isConvexQuad, type Point, type Quad } from "@/features/documents/utils/scanner/geometry";

const CORNER_KEYS = ["topLeft", "topRight", "bottomRight", "bottomLeft"] as const;

interface CornerEditorProps {
  imageUrl: string;
  width: number;
  height: number;
  quad: Quad;
  onChange: (quad: Quad) => void;
}

/** Shows a photo with the detected page outline; the four corners can be dragged or moved with arrow keys. */
export function CornerEditor({ imageUrl, width, height, quad, onChange }: CornerEditorProps) {
  const { t } = useTranslation("batches");
  const svgRef = useRef<SVGSVGElement>(null);
  const [dragging, setDragging] = useState<number | null>(null);
  const radius = Math.max(width, height) * 0.018;
  const hit = radius * 3;

  const toImagePoint = (event: PointerEvent): Point => {
    const box = svgRef.current?.getBoundingClientRect();
    if (!box) return { x: 0, y: 0 };
    return clampPoint({ x: ((event.clientX - box.left) / box.width) * width, y: ((event.clientY - box.top) / box.height) * height }, width, height);
  };

  const move = (index: number, point: Point) => {
    const next = quad.map((corner, i) => (i === index ? point : corner)) as Quad;
    // Don't let a corner cross over and fold the page.
    if (isConvexQuad(next)) onChange(next);
  };

  const onKeyDown = (index: number) => (event: KeyboardEvent) => {
    const step = (event.shiftKey ? 0.05 : 0.01) * Math.max(width, height);
    const delta: Record<string, Point> = { ArrowLeft: { x: -step, y: 0 }, ArrowRight: { x: step, y: 0 }, ArrowUp: { x: 0, y: -step }, ArrowDown: { x: 0, y: step } };
    const d = delta[event.key];
    if (!d) return;
    event.preventDefault();
    move(index, clampPoint({ x: quad[index].x + d.x, y: quad[index].y + d.y }, width, height));
  };

  const outline = quad.map((point) => `${point.x},${point.y}`).join(" ");

  return (
    <div className="relative mx-auto w-fit max-w-full touch-none select-none">
      <img src={imageUrl} alt={t("scanner.photoOfPage")} className="block max-h-[60dvh] max-w-full object-contain" draggable={false} />
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
        onPointerMove={(event) => dragging !== null && move(dragging, toImagePoint(event))}
        onPointerUp={() => setDragging(null)}
        onPointerCancel={() => setDragging(null)}
      >
        <path d={`M0,0 H${width} V${height} H0 Z M${outline.replaceAll(" ", " L")} Z`} fill="rgb(20 20 19 / 0.45)" fillRule="evenodd" />
        <polygon points={outline} fill="none" stroke="#1e3a8a" strokeWidth={radius * 0.35} strokeLinejoin="round" />
        {quad.map((point, index) => (
          <g key={CORNER_KEYS[index]}>
            <circle
              cx={point.x}
              cy={point.y}
              r={hit}
              fill="transparent"
              className="cursor-grab outline-none focus-visible:fill-[#1e3a8a]/30"
              tabIndex={0}
              role="slider"
              aria-label={t("scanner.corner", { name: t(`scanner.corners.${CORNER_KEYS[index]}`) })}
              aria-valuetext={t("scanner.cornerPosition", { x: Math.round((point.x / width) * 100), y: Math.round((point.y / height) * 100) })}
              aria-valuenow={Math.round((point.x / width) * 100)}
              onKeyDown={onKeyDown(index)}
              onPointerDown={(event) => {
                (event.target as Element).setPointerCapture?.(event.pointerId);
                setDragging(index);
              }}
            />
            <circle cx={point.x} cy={point.y} r={radius} fill="#f8fafc" stroke="#1e3a8a" strokeWidth={radius * 0.35} pointerEvents="none" />
          </g>
        ))}
      </svg>
    </div>
  );
}
