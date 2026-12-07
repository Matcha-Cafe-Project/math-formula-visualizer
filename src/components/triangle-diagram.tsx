import {
  type PointerEvent,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { DIAGRAM_COLORS as COLORS } from "../lib/colors.ts";
import {
  buildGeometry,
  clampLeg,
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
};

type Handle = "a" | "b";

type DragState = {
  handle: Handle;
  lastX: number;
  lastY: number;
  a: number;
  b: number;
};

const HANDLE_SCREEN_RADIUS = 9;
const FALLBACK_WIDTH = 400;
const FALLBACK_HEIGHT = 400;
const CHAR_WIDTH_RATIO = 0.62;
const FONT_PX = 13;

export const TriangleDiagram = ({
  a,
  b,
  onChangeA,
  onChangeB,
}: Props) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const [dragging, setDragging] = useState<Handle | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  const geometry = buildGeometry(a, b);
  const { base, squareA, squareB, squareC, A, B, C } = geometry;

  useLayoutEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const update = () => {
      const rect = svg.getBoundingClientRect();
      setSize((current) =>
        current.width === rect.width && current.height === rect.height
          ? current
          : { width: rect.width, height: rect.height },
      );
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  const width = size.width > 0 ? size.width : FALLBACK_WIDTH;
  const height = size.height > 0 ? size.height : FALLBACK_HEIGHT;

  const fontPx = FONT_PX;
  const cellPadPx = fontPx * 0.3;
  const sidePadPx = fontPx * 0.3;
  const topPadPx = fontPx * 0.4;
  const gapPx = fontPx * 0.6;
  const lineHeightPx = fontPx * 1.25;
  const legendBlockPx = lineHeightPx * 2 + fontPx * 0.2;
  const bottomPadPx = fontPx * 0.3;

  const valueA = formatNumber(a * a, 2);
  const valueB = formatNumber(b * b, 2);
  const valueC = formatNumber(a * a + b * b, 2);
  const longestValue = Math.max(
    valueA.length,
    valueB.length,
    valueC.length,
  );

  const legendCellPx =
    longestValue * CHAR_WIDTH_RATIO * fontPx + cellPadPx;
  const availWidth = Math.max(1, width - sidePadPx * 2);
  const availHeight = Math.max(
    1,
    height -
      topPadPx -
      gapPx -
      legendBlockPx -
      bottomPadPx,
  );
  const scale = Math.min(
    availWidth / base.width,
    availHeight / base.height,
  );
  const safeScale = scale > 0 ? scale : 1;

  const fontWorld = fontPx / safeScale;
  const sidePad = sidePadPx / safeScale;
  const topPad = topPadPx / safeScale;
  const gap = gapPx / safeScale;
  const lineHeight = lineHeightPx / safeScale;
  const legendBlock = legendBlockPx / safeScale;
  const bottomPad = bottomPadPx / safeScale;
  const legendCell = legendCellPx / safeScale;
  const legendWidth = legendCell * 3;
  const contentWidth = Math.max(base.width, legendWidth);

  const viewBox = {
    x: base.minX - (contentWidth - base.width) / 2 - sidePad,
    y: base.minY - topPad,
    width: contentWidth + sidePad * 2,
    height: topPad + base.height + gap + legendBlock + bottomPad,
  };

  const centerX = viewBox.x + viewBox.width / 2;
  const legendTop = base.maxY + gap;
  const handleRadius = HANDLE_SCREEN_RADIUS / safeScale;

  const legend = [
    { key: "a" as const, label: "a²", value: valueA },
    { key: "b" as const, label: "b²", value: valueB },
    { key: "c" as const, label: "c²", value: valueC },
  ].map((entry, index) => ({
    ...entry,
    x: centerX + (index - 1) * legendCell,
    labelY: legendTop,
    valueY: legendTop + lineHeight,
  }));

  const rightAngle = Math.min(a, b) * 0.18;

  const moveHandle = (event: PointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current;
    const svg = svgRef.current;
    if (!drag || !svg) return;

    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const worldPerPixel = Math.max(
      viewBox.width / rect.width,
      viewBox.height / rect.height,
    );
    const dx = event.clientX - drag.lastX;
    const dy = event.clientY - drag.lastY;
    if (dx === 0 && dy === 0) return;

    drag.lastX = event.clientX;
    drag.lastY = event.clientY;

    if (drag.handle === "a") {
      const next = clampLeg(drag.a + dx * worldPerPixel);
      if (next !== drag.a) {
        drag.a = next;
        onChangeA(next);
      }
    } else {
      const next = clampLeg(drag.b - dy * worldPerPixel);
      if (next !== drag.b) {
        drag.b = next;
        onChangeB(next);
      }
    }
  };

  const startDrag =
    (handle: Handle) => (event: PointerEvent<SVGGElement>) => {
      event.preventDefault();
      event.stopPropagation();
      const svg = svgRef.current;
      if (!svg) return;
      svg.setPointerCapture(event.pointerId);
      dragRef.current = {
        handle,
        lastX: event.clientX,
        lastY: event.clientY,
        a,
        b,
      };
      setDragging(handle);
    };

  const endDrag = (event: PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (svg?.hasPointerCapture(event.pointerId)) {
      svg.releasePointerCapture(event.pointerId);
    }
    dragRef.current = null;
    setDragging(null);
  };

  const stopDrag = () => {
    dragRef.current = null;
    setDragging(null);
  };

  const handle = (point: Point, name: Handle, color: string) => (
    <g
      data-handle={name}
      className={
        dragging === name ? "cursor-grabbing" : "cursor-grab"
      }
      onPointerDown={startDrag(name)}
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
      />
    </g>
  );

  return (
    <div className="relative h-full w-full">
      <svg
        ref={svgRef}
        viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`}
        className="absolute inset-0 block h-full w-full touch-none select-none"
        role="img"
        aria-label={`Right triangle with legs a ${formatLength(a)} and b ${formatLength(b)}, hypotenuse c ${formatNumber(geometry.c, 2)}`}
        onPointerMove={moveHandle}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={stopDrag}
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

        {legend.map((entry) => (
          <g key={entry.key}>
            <text
              x={entry.x}
              y={entry.labelY}
              textAnchor="middle"
              dominantBaseline="hanging"
              fontSize={fontWorld}
              fontWeight={600}
              letterSpacing={0}
              fill={COLORS[entry.key]}
            >
              {entry.label}
            </text>
            <text
              x={entry.x}
              y={entry.valueY}
              textAnchor="middle"
              dominantBaseline="hanging"
              fontSize={fontWorld}
              fontWeight={400}
              letterSpacing={0}
              fill={COLORS[entry.key]}
              className="font-mono tabular-nums"
            >
              {entry.value}
            </text>
          </g>
        ))}

        {handle(B, "a", COLORS.a)}
        {handle(C, "b", COLORS.b)}
      </svg>
    </div>
  );
};
