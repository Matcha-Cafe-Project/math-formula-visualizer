import type { ReactNode } from "react";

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
  children: (scale: PlotScale) => ReactNode;
};

const niceStep = (span: number, target = 10) => {
  const raw = span / target;
  const power = 10 ** Math.floor(Math.log10(raw));
  const normalised = raw / power;
  const multiple = normalised <= 1 ? 1 : normalised <= 2 ? 2 : normalised <= 5 ? 5 : 10;
  return multiple * power;
};

export const Plot = ({
  xMin,
  xMax,
  yMin,
  yMax,
  label,
  width = 520,
  height = 340,
  pad = 32,
  xStep,
  yStep,
  children,
}: PlotProps) => {
  const stepX = xStep ?? niceStep(xMax - xMin);
  const stepY = yStep ?? niceStep(yMax - yMin);

  const toX = (x: number) => pad + ((x - xMin) / (xMax - xMin)) * (width - pad * 2);
  const toY = (y: number) => pad + ((yMax - y) / (yMax - yMin)) * (height - pad * 2);

  const xTicks: number[] = [];
  for (let value = Math.ceil(xMin / stepX) * stepX; value <= xMax + 1e-9; value += stepX) {
    xTicks.push(Number(value.toFixed(10)));
  }
  const yTicks: number[] = [];
  for (let value = Math.ceil(yMin / stepY) * stepY; value <= yMax + 1e-9; value += stepY) {
    yTicks.push(Number(value.toFixed(10)));
  }

  const axisY = yMin <= 0 && yMax >= 0 ? toY(0) : null;
  const axisX = xMin <= 0 && xMax >= 0 ? toX(0) : null;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="block h-auto w-full"
      role="img"
      aria-label={label}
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
        <line x1={pad} y1={axisY} x2={width - pad} y2={axisY} stroke="#8d8d8d" strokeWidth={1.5} />
      )}
      {axisX !== null && (
        <line x1={axisX} y1={pad} x2={axisX} y2={height - pad} stroke="#8d8d8d" strokeWidth={1.5} />
      )}
      {children({ toX, toY, width, height, pad, xMin, xMax, yMin, yMax })}
    </svg>
  );
};

type PlotCardProps = PlotProps & {
  title: string;
  caption?: string;
};

export const PlotCard = ({ title, caption, ...plot }: PlotCardProps) => (
  <Card className="flex flex-col gap-2">
    <h3>{title}</h3>
    <Plot {...plot} />
    {caption && <p className="text-xs leading-5 text-muted-foreground">{caption}</p>}
  </Card>
);
