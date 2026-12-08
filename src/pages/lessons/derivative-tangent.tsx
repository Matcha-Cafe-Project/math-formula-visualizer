import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const DerivativeTangent = () => {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const [x0, setX0] = useState(2);

  const y0 = a * x0 * x0 + b;
  const slope = 2 * a * x0;

  const candidates = [a * 25 + b, b, y0, y0 + slope, y0 - slope];
  const rawMin = Math.min(...candidates);
  const rawMax = Math.max(...candidates);
  const span = rawMax - rawMin;
  const margin = Math.max(2, span * 0.2);
  const yMin = rawMin - margin;
  const yMax = rawMax + margin;

  const runDirection = x0 <= 4 ? 1 : -1;
  const runEnd = x0 + runDirection;
  const rise = slope * runDirection;

  let lineLeft = -5;
  let lineRight = 5;
  if (Math.abs(slope) > 1e-9) {
    const atYMin = x0 + (yMin - y0) / slope;
    const atYMax = x0 + (yMax - y0) / slope;
    lineLeft = Math.max(-5, Math.min(atYMin, atYMax));
    lineRight = Math.min(5, Math.max(atYMin, atYMax));
  }

  const minusB = b < 0 ? "-" : "+";
  const absB = Math.abs(b);
  const slopeSign = slope < 0 ? "-" : "+";
  const absSlope = Math.abs(slope);

  return (
    <LessonPage
      title="Derivative at a point and tangent line"
      intro="The derivative gives the slope of the curve at one point. Draw the tangent with that slope and it touches the curve without cutting through it."
      level="grade-12"
      strand="calculus"
      plot={
        <PlotCard
          title="Curve and tangent line"
          caption="Blue is the curve. Green is the tangent at x0, with the rise-over-run triangle. The purple dot is the point of tangency."
          xMin={-5}
          xMax={5}
          yMin={yMin}
          yMax={yMax}
          xStep={1}
          label={`Curve y equals ${formatNumber(a, 1)} x squared plus ${formatNumber(b, 1)}, with a tangent at x equals ${formatNumber(x0, 1)} and slope ${formatNumber(slope, 2)}.`}
        >
          {({ toX, toY }) => {
            const curvePoints = Array.from({ length: 121 }, (_, index) => {
              const x = -5 + (10 * index) / 120;
              return `${toX(x)},${toY(a * x * x + b)}`;
            }).join(" ");
            return (
              <>
                <polyline
                  points={curvePoints}
                  fill="none"
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={2.5}
                />
                <line
                  x1={toX(lineLeft)}
                  y1={toY(y0 + slope * (lineLeft - x0))}
                  x2={toX(lineRight)}
                  y2={toY(y0 + slope * (lineRight - x0))}
                  stroke={DIAGRAM_COLORS.b}
                  strokeWidth={2}
                />
                <polygon
                  points={[
                    `${toX(x0)},${toY(y0)}`,
                    `${toX(runEnd)},${toY(y0)}`,
                    `${toX(runEnd)},${toY(y0 + rise)}`,
                  ].join(" ")}
                  fill={DIAGRAM_COLORS.b}
                  fillOpacity={0.16}
                  stroke={DIAGRAM_COLORS.b}
                  strokeWidth={1.5}
                />
                <circle
                  cx={toX(x0)}
                  cy={toY(y0)}
                  r={5}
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
            <dt className="text-muted-foreground">Point x0</dt>
            <dd className="text-right tabular-nums">{formatNumber(x0, 1)}</dd>
            <dt className="text-muted-foreground">f(x0)</dt>
            <dd className="text-right tabular-nums">{formatNumber(y0, 2)}</dd>
            <dt className="text-muted-foreground">f'(x) = 2a x</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(2 * a, 1)}x
            </dd>
            <dt className="text-muted-foreground">f'(x0)</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(slope, 2)}
            </dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              f(x) = {formatNumber(a, 1)}x^2 {minusB} {formatNumber(absB, 1)}
            </p>
            <p className="break-words">
              f'(x) = 2 * {formatNumber(a, 1)}x ={" "}
              {formatNumber(2 * a, 1)}x
            </p>
            <p className="break-words">
              f({formatNumber(x0, 1)}) = {formatNumber(a, 1)} * (
              {formatNumber(x0, 1)})^2 {minusB} {formatNumber(absB, 1)} ={" "}
              {formatNumber(y0, 2)}
            </p>
            <p className="break-words">
              f'({formatNumber(x0, 1)}) = 2 * {formatNumber(a, 1)} *{" "}
              {formatNumber(x0, 1)} = {formatNumber(slope, 2)}
            </p>
            {slope === 0 ? (
              <p className="break-words">
                y = {formatNumber(y0, 2)}, a horizontal tangent
              </p>
            ) : (
              <p className="break-words">
                y = {formatNumber(y0, 2)} {slopeSign}{" "}
                {formatNumber(absSlope, 2)}(x - {formatNumber(x0, 1)})
              </p>
            )}
          </div>
        </>
      }
      controls={
        <>
          <ValueControl
            label="Coefficient a"
            value={a}
            min={-3}
            max={3}
            step={0.1}
            onChange={setA}
          />
          <ValueControl
            label="Constant b"
            value={b}
            min={-10}
            max={10}
            step={0.1}
            onChange={setB}
          />
          <ValueControl
            label="Point x0"
            value={x0}
            min={-5}
            max={5}
            step={0.1}
            onChange={setX0}
          />
        </>
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            The derivative is the slope of the curve at a single point. As two
            points on the curve move closer together, the slope between them
            settles on the derivative. The tangent line uses that slope.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            The tangent is the best straight-line approximation to the curve
            near the point. Derivatives measure rates of change and help find
            maximum and minimum values and sketch curves.
          </p>
        </>
      }
    />
  );
};
