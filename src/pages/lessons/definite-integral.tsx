import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const DefiniteIntegral = () => {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const [lo, setLo] = useState(-2);
  const [hi, setHi] = useState(2);

  const lower = Math.min(lo, hi);
  const upper = Math.max(lo, hi);
  const span = upper - lower;
  const swapped = hi < lo;

  const f = (x: number) => a * x * x + b;
  const antiderivative = (x: number) => (a / 3) * x ** 3 + b * x;
  const area = antiderivative(upper) - antiderivative(lower);

  const curvePoints = Array.from({ length: 161 }, (_, index) => {
    const x = -8 + (index / 160) * 16;
    return { x, y: f(x) };
  });

  const areaPoints = Array.from({ length: 81 }, (_, index) => {
    const x = lower + (index / 80) * span;
    return { x, y: f(x) };
  });

  const stripCount = 8;
  const stripWidth = span / stripCount;

  const edgeValues = [-8, 8, lower, upper].map(f);
  const yMin = Math.min(0, ...edgeValues) - 8;
  const yMax = Math.max(0, ...edgeValues) + 8;

  return (
    <LessonPage
      title="Definite integral and area under a curve"
      intro="A definite integral adds up the area between a curve and the x axis over an interval. Change the function and the bounds and watch the total update."
      level="uni-2"
      strand="calculus"
      plot={
        <PlotCard
          title="Area under f(x) = a x² + b"
          caption={
            swapped
              ? "The upper bound sits below the lower bound, so the area is drawn from the smaller value up to the larger one."
              : "Blue shades the area between the bounds. Purple strips show the thin rectangles that add up to it."
          }
          xMin={-8}
          xMax={8}
          yMin={yMin}
          yMax={yMax}
          xStep={2}
          label={`The curve f of x equals ${formatNumber(a, 1)} x squared plus ${formatNumber(b, 1)}, with the area from ${formatNumber(lower, 1)} to ${formatNumber(upper, 1)} shaded. The definite integral is ${formatNumber(area, 2)}.`}
        >
          {({ toX, toY }) => {
            const curvePath = curvePoints
              .map(
                (point, index) =>
                  `${index === 0 ? "M" : "L"}${toX(point.x)} ${toY(point.y)}`,
              )
              .join(" ");
            const areaPath =
              span > 1e-9
                ? `M${toX(lower)} ${toY(0)} ${areaPoints
                    .map((point) => `L${toX(point.x)} ${toY(point.y)}`)
                    .join(" ")} L${toX(upper)} ${toY(0)} Z`
                : "";

            return (
              <>
                {areaPath && (
                  <path
                    d={areaPath}
                    fill={DIAGRAM_COLORS.a}
                    fillOpacity={0.25}
                    stroke="none"
                  />
                )}
                {span > 1e-9 &&
                  Array.from({ length: stripCount }, (_, index) => {
                    const start = lower + index * stripWidth;
                    const midpoint = start + stripWidth / 2;
                    const top = toY(f(midpoint));
                    const base = toY(0);
                    return (
                      <rect
                        key={index}
                        x={toX(start)}
                        y={Math.min(top, base)}
                        width={Math.max(
                          0,
                          toX(start + stripWidth) - toX(start),
                        )}
                        height={Math.abs(base - top)}
                        fill={DIAGRAM_COLORS.c}
                        fillOpacity={0.14}
                        stroke={DIAGRAM_COLORS.c}
                        strokeOpacity={0.5}
                        strokeWidth={1}
                      />
                    );
                  })}
                <path
                  d={curvePath}
                  fill="none"
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={2.5}
                />
                <line
                  x1={toX(lower)}
                  y1={toY(yMin)}
                  x2={toX(lower)}
                  y2={toY(yMax)}
                  stroke={DIAGRAM_COLORS.c}
                  strokeWidth={1.5}
                  strokeDasharray="5 4"
                />
                <line
                  x1={toX(upper)}
                  y1={toY(yMin)}
                  x2={toX(upper)}
                  y2={toY(yMax)}
                  stroke={DIAGRAM_COLORS.c}
                  strokeWidth={1.5}
                  strokeDasharray="5 4"
                />
                <circle
                  cx={toX(lower)}
                  cy={toY(f(lower))}
                  r={4}
                  fill={DIAGRAM_COLORS.c}
                />
                <circle
                  cx={toX(upper)}
                  cy={toY(f(upper))}
                  r={4}
                  fill={DIAGRAM_COLORS.c}
                />
              </>
            );
          }}
        </PlotCard>
      }
      working={
        <>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
            <dt className="text-muted-foreground">a</dt>
            <dd className="text-right tabular-nums">{formatNumber(a, 1)}</dd>
            <dt className="text-muted-foreground">b</dt>
            <dd className="text-right tabular-nums">{formatNumber(b, 1)}</dd>
            <dt className="text-muted-foreground">Interval start</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(lower, 1)}
            </dd>
            <dt className="text-muted-foreground">Interval end</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(upper, 1)}
            </dd>
            <dt className="text-muted-foreground">Definite integral</dt>
            <dd className="text-right tabular-nums">{formatNumber(area, 2)}</dd>
            <dt className="text-muted-foreground">Signed area</dt>
            <dd className="text-right tabular-nums">{formatNumber(area, 2)}</dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              F(x) = ({formatNumber(a / 3, 2)}) x³ + ({formatNumber(b, 2)}) x
            </p>
            <p className="break-words">
              ∫ f(x) dx from {formatNumber(lower, 1)} to{" "}
              {formatNumber(upper, 1)} = F({formatNumber(upper, 1)}) - F(
              {formatNumber(lower, 1)})
            </p>
            <p className="break-words">
              = ({formatNumber(a / 3, 2)})({formatNumber(upper, 2)})³ + (
              {formatNumber(b, 2)})({formatNumber(upper, 2)}) - [(
              {formatNumber(a / 3, 2)})({formatNumber(lower, 2)})³ + (
              {formatNumber(b, 2)})({formatNumber(lower, 2)})]
            </p>
            <p className="break-words">= {formatNumber(area, 2)}</p>
          </div>
          {swapped && (
            <p className="text-xs leading-5 text-muted-foreground">
              The upper bound was below the lower bound, so the interval runs
              from {formatNumber(lower, 1)} to {formatNumber(upper, 1)}.
            </p>
          )}
        </>
      }
      controls={
        <>
          <ValueControl
            label="Quadratic a"
            value={a}
            min={-2}
            max={2}
            step={0.1}
            onChange={setA}
          />
          <ValueControl
            label="Constant b"
            value={b}
            min={-5}
            max={5}
            step={0.1}
            onChange={setB}
          />
          <ValueControl
            label="Lower bound lo"
            value={lo}
            min={-5}
            max={5}
            step={0.1}
            onChange={setLo}
          />
          <ValueControl
            label="Upper bound hi"
            value={hi}
            min={-5}
            max={5}
            step={0.1}
            onChange={setHi}
          />
        </>
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            Integration adds up infinitely thin strips. Each strip has height
            f(x) and width dx, and the integral is the limit of their total as
            the strips get thinner.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            Distance from speed, work from force, and total accumulation from a
            rate all use the same idea. Where the curve sits below the x axis,
            the signed area counts as negative.
          </p>
        </>
      }
    />
  );
};
