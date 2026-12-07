import { type PointerEvent, useRef, useState } from "react";

import {
  buildGeometry,
  formatLength,
  formatNumber,
  type Point,
  toPoints,
} from "../lib/geometry.ts";

type Props = {
  a: number;
  b: number;
  onChangeA: (value: number) => void;
  onChangeB: (value: number) => void;
  maxA: number;
  maxB: number;
  min: number;
};

const COLORS = {
  a: "#4589ff",
  b: "#42be65",
  c: "#a56eff",
  edge: "#f4f4f4",
};

type Handle = "a" | "b";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const TriangleDiagram = ({
  a,
  b,
  onChangeA,
  onChangeB,
  maxA,
  maxB,
  min,
}: Props) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [frozenViewBox, setFrozenViewBox] = useState<string | null>(null);
  const [dragging, setDragging] = useState<Handle | null>(null);

  const geometry = buildGeometry(a, b);
  const { viewBox, squareA, squareB, squareC, A, B, C } = geometry;

  const fittedViewBox = `${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`;
  const activeViewBox = dragging
    ? (frozenViewBox ?? fittedViewBox)
    : fittedViewBox;

  const fontSize = viewBox.width * 0.028;
  const labelFont = fontSize * 0.82;
  const fontA = Math.min(labelFont, a * 0.28);
  const fontB = Math.min(labelFont, b * 0.28);
  const fontC = Math.min(labelFont, geometry.c * 0.2);
  const handleRadius = viewBox.width * 0.012;

  const pointerToWorld = (event: PointerEvent<SVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const matrix = svg.getScreenCTM();
    if (!matrix) return null;
    const point = new DOMPoint(event.clientX, event.clientY);
    return point.matrixTransform(matrix.inverse());
  };

  const moveHandle = (
    handle: Handle,
    event: PointerEvent<SVGElement>,
  ) => {
    const world = pointerToWorld(event);
    if (!world) return;
    if (handle === "a") {
      onChangeA(clamp(Math.round(world.x), min, maxA));
    } else {
      onChangeB(clamp(Math.round(-world.y), min, maxB));
    }
  };

  const startDrag =
    (handle: Handle) => (event: PointerEvent<SVGElement>) => {
      event.preventDefault();
      event.stopPropagation();
      setFrozenViewBox(fittedViewBox);
      setDragging(handle);
      event.currentTarget.setPointerCapture(event.pointerId);
      moveHandle(handle, event);
    };

  const handleMove = (event: PointerEvent<SVGElement>) => {
    if (dragging) moveHandle(dragging, event);
  };

  const endDrag = (event: PointerEvent<SVGElement>) => {
    if (!dragging) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setFrozenViewBox(null);
    setDragging(null);
  };

  const rightAngle = Math.min(a, b) * 0.18;

  const handle = (point: Point, name: Handle, color: string) => (
    <g
      className="cursor-grab active:cursor-grabbing"
      onPointerDown={startDrag(name)}
      style={{ touchAction: "none" }}
    >
      <circle
        cx={point.x}
        cy={point.y}
        r={handleRadius * 2.4}
        fill="transparent"
      />
      <circle
        cx={point.x}
        cy={point.y}
        r={handleRadius}
        fill={color}
        stroke={COLORS.edge}
        strokeWidth={2}
        vectorEffect="non-scaling-stroke"
        className="transition-[r]"
      />
    </g>
  );

  return (
    <svg
      ref={svgRef}
      viewBox={activeViewBox}
      className="block h-full w-full select-none"
      role="img"
      aria-label={`Right triangle with legs a ${formatLength(a)} and b ${formatLength(b)}, hypotenuse c ${formatNumber(geometry.c, 2)}`}
      onPointerMove={handleMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
    >
      <polygon
        points={toPoints(squareA)}
        fill={COLORS.a}
        fillOpacity={0.22}
        stroke={COLORS.a}
        strokeOpacity={0.75}
        strokeWidth={1.5}
        vectorEffect="non-scaling-stroke"
      />
      <polygon
        points={toPoints(squareB)}
        fill={COLORS.b}
        fillOpacity={0.22}
        stroke={COLORS.b}
        strokeOpacity={0.75}
        strokeWidth={1.5}
        vectorEffect="non-scaling-stroke"
      />
      <polygon
        points={toPoints(squareC)}
        fill={COLORS.c}
        fillOpacity={0.22}
        stroke={COLORS.c}
        strokeOpacity={0.75}
        strokeWidth={1.5}
        vectorEffect="non-scaling-stroke"
      />

      <polygon
        points={toPoints([A, B, C])}
        fill={COLORS.edge}
        fillOpacity={0.08}
        stroke={COLORS.edge}
        strokeWidth={2}
        vectorEffect="non-scaling-stroke"
      />

      <polyline
        points={toPoints([
          { x: rightAngle, y: 0 },
          { x: rightAngle, y: -rightAngle },
          { x: 0, y: -rightAngle },
        ])}
        fill="none"
        stroke={COLORS.edge}
        strokeOpacity={0.55}
        strokeWidth={1.5}
        vectorEffect="non-scaling-stroke"
      />

      <text
        x={a / 2}
        y={a / 2}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={fontA}
        fontWeight={500}
        fill={COLORS.a}
      >
        a² = {formatNumber(a * a, 1)}
      </text>
      <text
        x={-b / 2}
        y={-b / 2}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={fontB}
        fontWeight={500}
        fill={COLORS.b}
      >
        b² = {formatNumber(b * b, 1)}
      </text>
      <text
        x={(a + b) / 2}
        y={-(a + b) / 2}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={fontC}
        fontWeight={500}
        fill={COLORS.c}
      >
        c² = {formatNumber(a * a + b * b, 1)}
      </text>

      {handle(B, "a", COLORS.a)}
      {handle(C, "b", COLORS.b)}
    </svg>
  );
};
