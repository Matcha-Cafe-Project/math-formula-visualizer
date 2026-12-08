import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ResetButton } from "../../components/reset-button.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const INITIAL_A = 1;
const INITIAL_B = 0;
const INITIAL_LO = -2;
const INITIAL_HI = 2;
const STRIP_COUNT = 8;

const snapToStep = (
  value: number,
  min: number,
  max: number,
  step: number,
) => {
  const clamped = Math.min(max, Math.max(min, value));
  const snapped = Math.round((clamped - min) / step) * step + min;
  return Number(snapped.toFixed(6));
};

export const DefiniteIntegral = () => {
  const [a, setA] = useState(INITIAL_A);
  const [b, setB] = useState(INITIAL_B);
  const [lo, setLo] = useState(INITIAL_LO);
  const [hi, setHi] = useState(INITIAL_HI);

  const lower = Math.min(lo, hi);
  const upper = Math.max(lo, hi);
  const span = upper - lower;
  const swapped = hi < lo;

  const f = (x: number) => a * x * x + b;
  const antiderivative = (x: number) => (a / 3) * x ** 3 + b * x;
  const signedArea = antiderivative(upper) - antiderivative(lower);
  const integral = antiderivative(hi) - antiderivative(lo);
  const upperValue = antiderivative(upper);
  const lowerValue = antiderivative(lower);

  const curvePoints = Array.from({ length: 161 }, (_, index) => {
    const x = -8 + (index / 160) * 16;
    return { x, y: f(x) };
  });

  const areaPoints = Array.from({ length: 81 }, (_, index) => {
    const x = lower + (index / 80) * span;
    return { x, y: f(x) };
  });

  const stripWidth = span / STRIP_COUNT;

  const riemann = Array.from({ length: STRIP_COUNT }, (_, index) => {
    const start = lower + index * stripWidth;
    const midpoint = start + stripWidth / 2;
    return f(midpoint) * stripWidth;
  }).reduce((total, piece) => total + piece, 0);

  const edgeValues = [-8, 0, 8, lower, upper].map(f);
  const yMin = Math.min(0, ...edgeValues) - 8;
  const yMax = Math.max(0, ...edgeValues) + 8;

  const reset = () => {
    setA(INITIAL_A);
    setB(INITIAL_B);
    setLo(INITIAL_LO);
    setHi(INITIAL_HI);
  };

  return (
    <LessonPage
      title="Definite integral and area under a curve"
      intro="A definite integral adds up the signed area between a curve and the x axis over an interval. Change the function and the bounds and watch the total update."
      level="uni-2"
      strand="calculus"
      plot={
        <PlotCard
          title="Area under f(x) = a x² + b"
          caption={
            swapped
              ? "The upper bound sits below the lower bound, so the integral changes sign while the shaded region is still drawn from the smaller value to the larger one."
              : "Blue shades the signed area between the curve and the x axis. Purple strips show the rectangles behind the Riemann sum."
          }
          xMin={-8}
          xMax={8}
          yMin={yMin}
          yMax={yMax}
          xStep={2}
          xLabel="x"
          yLabel="f(x)"
          label={`The curve f of x equals ${formatNumber(a, 1)} x squared plus ${formatNumber(b, 1)}, with the signed area from ${formatNumber(lower, 1)} to ${formatNumber(upper, 1)} shaded. The signed area is ${formatNumber(signedArea, 2)}.`}
        >
          {({ toX, toY, width, height, pad }) => {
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
            const midX = (lower + upper) / 2;
            const labelY = Math.min(
              height - pad - 8,
              Math.max(
                pad + 14,
                (toY(0) + toY(f(midX))) / 2,
              ),
            );
            const labelX = Math.min(
              width - pad - 78,
              Math.max(pad + 78, toX(midX)),
            );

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
                  Array.from({ length: STRIP_COUNT }, (_, index) => {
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
                {span > 1e-9 && (
                  <text
                    x={labelX}
                    y={labelY}
                    fill={DIAGRAM_COLORS.edge}
                    fontSize={12}
                    textAnchor="middle"
                  >
                    signed area = {formatNumber(signedArea, 2)}
                  </text>
                )}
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
            <dt className="text-muted-foreground">Integral from lo to hi</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(integral, 2)}
            </dd>
            <dt className="text-muted-foreground">
              Signed area over the interval
            </dt>
            <dd className="text-right tabular-nums">
              {formatNumber(signedArea, 2)}
            </dd>
            <dt className="text-muted-foreground">
              Midpoint Riemann sum, 8 strips
            </dt>
            <dd className="text-right tabular-nums">
              {formatNumber(riemann, 2)}
            </dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              F(x) = ({formatNumber(a / 3, 2)}) x³ + ({formatNumber(b, 2)}) x
            </p>
            <p className="break-words">
              F({formatNumber(upper, 1)}) = {formatNumber(upperValue, 2)}, F(
              {formatNumber(lower, 1)}) = {formatNumber(lowerValue, 2)}
            </p>
            <p className="break-words">
              signed area = {formatNumber(upperValue, 2)} −{" "}
              {formatNumber(lowerValue, 2)} = {formatNumber(signedArea, 2)}
            </p>
            <p className="break-words">
              integral from {formatNumber(lo, 1)} to {formatNumber(hi, 1)} = F(
              {formatNumber(hi, 1)}) − F({formatNumber(lo, 1)}) ={" "}
              {formatNumber(integral, 2)}
            </p>
          </div>
          {swapped && (
            <p className="text-xs leading-5 text-muted-foreground">
              The upper bound was below the lower bound, so the integral changes
              sign: {formatNumber(integral, 2)} instead of{" "}
              {formatNumber(signedArea, 2)}.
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
            onChange={(next) => setA(snapToStep(next, -2, 2, 0.1))}
          />
          <ValueControl
            label="Constant b"
            value={b}
            min={-5}
            max={5}
            step={0.1}
            onChange={(next) => setB(snapToStep(next, -5, 5, 0.1))}
          />
          <ValueControl
            label="Lower bound lo"
            value={lo}
            min={-5}
            max={5}
            step={0.1}
            onChange={(next) => setLo(snapToStep(next, -5, 5, 0.1))}
          />
          <ValueControl
            label="Upper bound hi"
            value={hi}
            min={-5}
            max={5}
            step={0.1}
            onChange={(next) => setHi(snapToStep(next, -5, 5, 0.1))}
          />
          <ResetButton onClick={reset} />
        </>
      }
      explanation={
        <LessonExplanation
          intro="Integration adds up thin strips. Each strip has height f(x) and width dx, and the integral is the limit of the total as the strips get thinner."
          example={
            <>
              <p>
                Take a = 1 and b = 0 over the interval from -2 to 2. The
                antiderivative is x³ / 3, so the integral is 8 / 3 − (−8 / 3) =
                16 / 3 = 5.33.
              </p>
              <p>
                Take a = 1 and b = -3 over the interval from 0 to 2. The
                antiderivative is x³ / 3 − 3x, so the integral is 8 / 3 − 6 =
                −3.33. The curve sits below the x axis there, so the signed area
                is negative.
              </p>
            </>
          }
          formula="\int_a^b f(x)\,dx = F(b)-F(a)"
          tryThis={[
            "Set a = 0 and b = 2. The curve is the flat line y = 2, so the integral equals 2 times the interval width.",
            "Set a = 1 and b = -3 with bounds 0 and 2. The curve crosses the x axis and the integral reads -3.33.",
            "Set lo = 2 and hi = -1. The bounds swap in the drawing, and the integral becomes the negative of the signed area.",
          ]}
        />
      }
    />
  );
};
