import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

import { Card } from "./card.tsx";

export type PlotScale = {
  toX: (x: number) => number;
  toY: (y: number) => number;
  width: number;
  height: number;
  pad: number;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
};

type PlotProps = {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  label: string;
  width?: number;
  height?: number;
  pad?: number;
  xStep?: number;
  yStep?: number;
  xLabel?: string;
  yLabel?: string;
  onDrag?: (x: number, y: number) => void;
  children: (scale: PlotScale) => ReactNode;
};

const niceStep = (span: number, target = 8) => {
  if (!Number.isFinite(span) || span <= 0) return 1;
  const raw = span / target;
  const power = 10 ** Math.floor(Math.log10(raw));
  const normalised = raw / power;
  const multiple = normalised <= 1 ? 1 : normalised <= 2 ? 2 : normalised <= 5 ? 5 : 10;
  return multiple * power;
};

const tickText = (value: number, step: number) => {
  const safe = Object.is(value, -0) ? 0 : value;
  if (safe === 0) return "0";
  if (Math.abs(safe) >= 10000 || Math.abs(safe) < 0.001) {
    return safe.toExponential(1).replace("e+", "e");
  }
  const decimals = step >= 1 ? 0 : step >= 0.1 ? 1 : step >= 0.01 ? 2 : 3;
  return safe.toFixed(decimals).replace("-", "\u2212");
};

export const Plot = ({
  xMin,
  xMax,
  yMin,
  yMax,
  label,
  width: baseWidth = 520,
  height: baseHeight = 340,
  pad = 64,
  xStep,
  yStep,
  xLabel,
  yLabel,
  onDrag,
  children,
}: PlotProps) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [measured, setMeasured] = useState<number | null>(null);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    const update = () => {
      const next = node.getBoundingClientRect().width;
      if (next > 0) setMeasured(next);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const width = measured ?? baseWidth;
  const height = baseWidth > 0 ? width * (baseHeight / baseWidth) : baseHeight;

  const safeXMax = xMax > xMin ? xMax : xMin + 1;
  const safeYMax = yMax > yMin ? yMax : yMin + 1;
  const innerW = width - pad * 2;
  const innerH = height - pad * 2;
  const targetX = Math.min(10, Math.max(4, Math.floor(innerW / 46)));
  const targetY = Math.min(10, Math.max(4, Math.floor(innerH / 46)));
  const tickValues = (lo: number, hi: number, step: number) => {
    const values: number[] = [];
    for (let value = Math.ceil(lo / step) * step; value <= hi + 1e-9; value += step) {
      values.push(Number(value.toFixed(10)));
      if (values.length > 60) break;
    }
    return values;
  };
  let stepX = xStep ?? niceStep(safeXMax - xMin, targetX);
  let stepY = yStep ?? niceStep(safeYMax - yMin, targetY);
  let xTicks = tickValues(xMin, safeXMax, stepX);
  let yTicks = tickValues(yMin, safeYMax, stepY);
  if (xTicks.length > targetX + 1) {
    stepX = niceStep(safeXMax - xMin, targetX);
    xTicks = tickValues(xMin, safeXMax, stepX);
  }
  if (yTicks.length > targetY + 1) {
    stepY = niceStep(safeYMax - yMin, targetY);
    yTicks = tickValues(yMin, safeYMax, stepY);
  }

  const toX = (x: number) => pad + ((x - xMin) / (safeXMax - xMin)) * (width - pad * 2);
  const toY = (y: number) => pad + ((safeYMax - y) / (safeYMax - yMin)) * (height - pad * 2);

  const axisY = yMin <= 0 && safeYMax >= 0 ? toY(0) : null;
  const axisX = xMin <= 0 && safeXMax >= 0 ? toX(0) : null;

  const handleDrag = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (!onDrag) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const scaleX = width / rect.width;
    const scaleY = height / rect.height;
    const px = (event.clientX - rect.left) * scaleX;
    const py = (event.clientY - rect.top) * scaleY;
    const innerW = width - pad * 2;
    const innerH = height - pad * 2;
    const x = xMin + ((px - pad) / innerW) * (safeXMax - xMin);
    const y = safeYMax - ((py - pad) / innerH) * (safeYMax - yMin);
    onDrag(
      Math.min(safeXMax, Math.max(xMin, x)),
      Math.min(safeYMax, Math.max(yMin, y)),
    );
  };

  return (
    <div ref={wrapRef} className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="block h-auto w-full"
        style={onDrag ? { touchAction: "none" } : undefined}
        role="img"
        aria-label={label}
        onPointerDown={(event) => {
          if (!onDrag) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          handleDrag(event);
        }}
        onPointerMove={(event) => {
          if (!onDrag || event.buttons !== 1) return;
          handleDrag(event);
        }}
      >
        <rect width={width} height={height} fill="transparent" />
        <g stroke="#393939" strokeWidth={1}>
          {xTicks.map((value) => (
            <line key={`v${value}`} x1={toX(value)} y1={pad} x2={toX(value)} y2={height - pad} />
          ))}
          {yTicks.map((value) => (
            <line key={`h${value}`} x1={pad} y1={toY(value)} x2={width - pad} y2={toY(value)} />
          ))}
        </g>
        {axisY !== null && (
          <line x1={pad} y1={axisY} x2={width - pad} y2={axisY} stroke="#a8a8a8" strokeWidth={1.5} />
        )}
        {axisX !== null && (
          <line x1={axisX} y1={pad} x2={axisX} y2={height - pad} stroke="#a8a8a8" strokeWidth={1.5} />
        )}
        <g fill="#c6c6c6" fontSize={12} fontFamily="var(--ui-font-mono)">
          {xTicks.map((value) => (
            <text
              key={`xt${value}`}
              x={toX(value)}
              y={height - pad + 18}
              textAnchor="middle"
            >
              {tickText(value, stepX)}
            </text>
          ))}
          {yTicks.map((value) => (
            <text
              key={`yt${value}`}
              x={pad - 8}
              y={toY(value)}
              textAnchor="end"
              dominantBaseline="middle"
            >
              {tickText(value, stepY)}
            </text>
          ))}
        </g>
        {xLabel && (
          <text
            x={pad + (width - pad * 2) / 2}
            y={height - 10}
            textAnchor="middle"
            fill="#f4f4f4"
            fontSize={13}
          >
            {xLabel}
          </text>
        )}
        {yLabel && (
          <text
            x={15}
            y={pad + (height - pad * 2) / 2}
            textAnchor="middle"
            fill="#f4f4f4"
            fontSize={13}
            transform={`rotate(-90 15 ${pad + (height - pad * 2) / 2})`}
          >
            {yLabel}
          </text>
        )}
        {children({ toX, toY, width, height, pad, xMin, xMax: safeXMax, yMin, yMax: safeYMax })}
      </svg>
    </div>
  );
};

type PlotCardProps = PlotProps & {
  title: string;
  caption?: string;
};

export const PlotCard = ({ title, caption, ...plot }: PlotCardProps) => (
  <Card className="flex flex-col gap-2">
    <h2 className="text-xl">{title}</h2>
    <Plot {...plot} />
    {caption && <p className="text-xs leading-5 text-muted-foreground">{caption}</p>}
  </Card>
);
