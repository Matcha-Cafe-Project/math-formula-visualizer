import { type PointerEvent, useRef, useState } from "react";

import { DIAGRAM_COLORS } from "../lib/colors.ts";
import { formatNumber } from "../lib/geometry.ts";
import { Card } from "./card.tsx";

export type PlotPoint = { x: number; y: number };

type Props = {
  p1: PlotPoint;
  p2: PlotPoint;
  onChange: (point: "p1" | "p2", next: PlotPoint) => void;
};

const SIZE = 420;
const PAD = 30;
const MIN = -10;
const MAX = 10;

const snap = (value: number) =>
  Math.round(Math.min(MAX, Math.max(MIN, value)) * 10) / 10;

const toPxX = (x: number) => PAD + ((x - MIN) / (MAX - MIN)) * (SIZE - PAD * 2);
const toPxY = (y: number) =>
  PAD + ((MAX - y) / (MAX - MIN)) * (SIZE - PAD * 2);

export const DistanceVisualizer = ({ p1, p2, onChange }: Props) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const drag = useRef<{
    key: "p1" | "p2";
    lastX: number;
    lastY: number;
    point: PlotPoint;
  } | null>(null);
  const [dragging, setDragging] = useState<"p1" | "p2" | null>(null);

  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const distance = Math.hypot(dx, dy);
  const midpoint = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };

  const start =
    (key: "p1" | "p2") => (event: PointerEvent<SVGGElement>) => {
      event.preventDefault();
      event.stopPropagation();
      svgRef.current?.setPointerCapture(event.pointerId);
      drag.current = {
        key,
        lastX: event.clientX,
        lastY: event.clientY,
        point: key === "p1" ? p1 : p2,
      };
      setDragging(key);
    };

  const move = (event: PointerEvent<SVGSVGElement>) => {
    const state = drag.current;
    const svg = svgRef.current;
    if (!state || !svg) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const worldPerPixel = (MAX - MIN) / ((SIZE - PAD * 2) / SIZE * rect.width);
    const next = {
      x: snap(state.point.x + (event.clientX - state.lastX) * worldPerPixel),
      y: snap(state.point.y - (event.clientY - state.lastY) * worldPerPixel),
    };
    if (next.x === state.point.x && next.y === state.point.y) return;
    state.point = next;
    state.lastX = event.clientX;
    state.lastY = event.clientY;
    onChange(state.key, next);
  };

  const end = (event: PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (svg?.hasPointerCapture(event.pointerId)) {
      svg.releasePointerCapture(event.pointerId);
    }
    drag.current = null;
    setDragging(null);
  };

  const handle = (key: "p1" | "p2", point: PlotPoint) => (
    <g
      className={dragging === key ? "cursor-grabbing" : "cursor-grab"}
      onPointerDown={start(key)}
      data-point={key}
    >
      <circle cx={toPxX(point.x)} cy={toPxY(point.y)} r={18} fill="transparent" />
      <circle
        cx={toPxX(point.x)}
        cy={toPxY(point.y)}
        r={8}
        fill={DIAGRAM_COLORS.c}
        stroke="#161616"
        strokeWidth={2}
      />
    </g>
  );

  return (
    <Card className="flex flex-col gap-2">
      <h3>Coordinate grid</h3>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="block h-auto w-full touch-none select-none"
        role="img"
        aria-label={`Distance plot. Point 1 at ${formatNumber(p1.x, 1)}, ${formatNumber(p1.y, 1)}. Point 2 at ${formatNumber(p2.x, 1)}, ${formatNumber(p2.y, 1)}. Distance ${formatNumber(distance, 2)}.`}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
      >
        <rect width={SIZE} height={SIZE} fill="transparent" />
        <g stroke="#393939" strokeWidth={1}>
          {Array.from({ length: 21 }, (_, index) => {
            const value = MIN + index;
            return (
              <g key={index}>
                <line
                  x1={toPxX(value)}
                  y1={PAD}
                  x2={toPxX(value)}
                  y2={SIZE - PAD}
                />
                <line
                  x1={PAD}
                  y1={toPxY(value)}
                  x2={SIZE - PAD}
                  y2={toPxY(value)}
                />
              </g>
            );
          })}
        </g>
        <line
          x1={PAD}
          y1={toPxY(0)}
          x2={SIZE - PAD}
          y2={toPxY(0)}
          stroke="#8d8d8d"
          strokeWidth={1.5}
        />
        <line
          x1={toPxX(0)}
          y1={PAD}
          x2={toPxX(0)}
          y2={SIZE - PAD}
          stroke="#8d8d8d"
          strokeWidth={1.5}
        />

        <polyline
          points={`${toPxX(p1.x)},${toPxY(p1.y)} ${toPxX(p2.x)},${toPxY(p1.y)} ${toPxX(p2.x)},${toPxY(p2.y)}`}
          fill="none"
          stroke={DIAGRAM_COLORS.b}
          strokeWidth={1.5}
          strokeDasharray="6 4"
        />
        <line
          x1={toPxX(p1.x)}
          y1={toPxY(p1.y)}
          x2={toPxX(p2.x)}
          y2={toPxY(p2.y)}
          stroke={DIAGRAM_COLORS.a}
          strokeWidth={2.5}
        />
        <circle
          cx={toPxX(midpoint.x)}
          cy={toPxY(midpoint.y)}
          r={4}
          fill={DIAGRAM_COLORS.b}
        />

        {handle("p1", p1)}
        {handle("p2", p2)}
      </svg>
      <p className="text-xs text-muted-foreground">
        Drag either point. The dashed legs show delta x and delta y, and the
        green dot is the midpoint.
      </p>
    </Card>
  );
};
