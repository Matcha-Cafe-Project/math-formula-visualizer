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
const INITIAL_X0 = 2;
const DIFFERENCE_H = 0.1;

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

export const DerivativeTangent = () => {
  const [a, setA] = useState(INITIAL_A);
  const [b, setB] = useState(INITIAL_B);
  const [x0, setX0] = useState(INITIAL_X0);

  const f = (x: number) => a * x * x + b;
  const y0 = f(x0);
  const slope = 2 * a * x0;
  const secant =
    (f(x0 + DIFFERENCE_H) - f(x0)) / DIFFERENCE_H;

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
  if (Math.abs(slope) > 1e-6) {
    const atYMin = x0 + (yMin - y0) / slope;
    const atYMax = x0 + (yMax - y0) / slope;
    lineLeft = Math.max(-5, Math.min(atYMin, atYMax));
    lineRight = Math.min(5, Math.max(atYMin, atYMax));
  }

  const minusB = b < 0 ? "-" : "+";
  const absB = Math.abs(b);
  const slopeSign = slope < 0 ? "-" : "+";
  const absSlope = Math.abs(slope);

  const reset = () => {
    setA(INITIAL_A);
    setB(INITIAL_B);
    setX0(INITIAL_X0);
  };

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
          xLabel="x"
          yLabel="y"
          onDrag={(x) => setX0(snapToStep(x, -5, 5, 0.1))}
          label={`Curve y equals ${formatNumber(a, 1)} x squared plus ${formatNumber(b, 1)}, with a tangent at x equals ${formatNumber(x0, 1)} and slope ${formatNumber(slope, 2)}.`}
        >
          {({ toX, toY, width, height, pad }) => {
            const curvePoints = Array.from({ length: 121 }, (_, index) => {
              const x = -5 + (10 * index) / 120;
              return `${toX(x)},${toY(f(x))}`;
            }).join(" ");
            const pointX = toX(x0);
            const pointY = toY(y0);
            const pointLabelX = Math.min(
              width - pad - 60,
              Math.max(pad + 60, pointX),
            );
            const pointLabelY = Math.min(
              height - pad - 10,
              Math.max(pad + 14, pointY - 14),
            );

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
                  cx={pointX}
                  cy={pointY}
                  r={5}
                  fill={DIAGRAM_COLORS.c}
                />
                <text
                  x={pointLabelX}
                  y={pointLabelY}
                  fill={DIAGRAM_COLORS.edge}
                  fontSize={12}
                  textAnchor="middle"
                >
                  P({formatNumber(x0, 1)}, {formatNumber(y0, 2)})
                </text>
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
            <dt className="text-muted-foreground">
              Secant slope at h = {formatNumber(DIFFERENCE_H, 1)}
            </dt>
            <dd className="text-right tabular-nums">
              {formatNumber(secant, 2)}
            </dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              f(x) = {formatNumber(a, 1)}x² {minusB} {formatNumber(absB, 1)}
            </p>
            <p className="break-words">
              f'(x) = 2 × {formatNumber(a, 1)}x = {formatNumber(2 * a, 1)}x
            </p>
            <p className="break-words">
              f({formatNumber(x0, 1)}) = {formatNumber(a, 1)} × (
              {formatNumber(x0, 1)})² {minusB} {formatNumber(absB, 1)} ={" "}
              {formatNumber(y0, 2)}
            </p>
            <p className="break-words">
              f'({formatNumber(x0, 1)}) = lim h→0 [f({formatNumber(x0, 1)} + h)
              − f({formatNumber(x0, 1)})] / h = {formatNumber(slope, 2)}
            </p>
            <p className="break-words">
              at h = {formatNumber(DIFFERENCE_H, 1)} the secant slope is{" "}
              {formatNumber(secant, 2)}
            </p>
            {slope === 0 ? (
              <p className="break-words">
                y = {formatNumber(y0, 2)}, a horizontal tangent
              </p>
            ) : (
              <p className="break-words">
                y = {formatNumber(y0, 2)} {slopeSign}{" "}
                {formatNumber(absSlope, 2)}(x − {formatNumber(x0, 1)})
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
            onChange={(next) => setA(snapToStep(next, -3, 3, 0.1))}
          />
          <ValueControl
            label="Constant b"
            value={b}
            min={-10}
            max={10}
            step={0.1}
            onChange={(next) => setB(snapToStep(next, -10, 10, 0.1))}
          />
          <ValueControl
            label="Point x0"
            value={x0}
            min={-5}
            max={5}
            step={0.1}
            onChange={(next) => setX0(snapToStep(next, -5, 5, 0.1))}
          />
          <ResetButton onClick={reset} />
        </>
      }
      explanation={
        <LessonExplanation
          intro="The derivative is the slope of the curve at a single point. As two points on the curve move closer together, the slope between them settles on the derivative, and the tangent line uses that slope."
          example={
            <>
              <p>
                Take a = 1, b = 0 and x0 = 2. The point of tangency is (2, 4),
                and f'(x) = 2x gives the slope 4. The tangent is y = 4 + 4(x −
                2), which simplifies to y = 4x − 4.
              </p>
              <p>
                Move x0 to 0. The slope 2a x0 becomes 0, so the tangent is the
                horizontal line y = 0. A small rise in x near the point changes
                y by about the slope times that rise.
              </p>
            </>
          }
          formula="f'(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}"
          tryThis={[
            "Set a = 1, b = 0 and x0 = -2. The slope is -4, and the green tangent falls from left to right.",
            "Set x0 = 0. The derivative 2a x0 is 0, so the tangent turns horizontal at the vertex.",
            "Set a = 0. The curve becomes the flat line y = b, and every tangent has slope 0.",
          ]}
        />
      }
    />
  );
};
