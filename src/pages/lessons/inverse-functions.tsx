import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ResetButton } from "../../components/reset-button.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const INITIAL_A = 1;
const A_MIN = 0.2;
const A_MAX = 3;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const InverseFunctions = () => {
  const [a, setA] = useState(INITIAL_A);

  const x0 = 2;
  const y0 = a * x0 ** 2;
  const limit = Math.max(10, y0 + 2);

  const forward = Array.from({ length: 81 }, (_, index) => {
    const x = (index / 80) * Math.sqrt(limit / a);
    return { x, y: a * x ** 2 };
  });

  const inverse = Array.from({ length: 81 }, (_, index) => {
    const x = (index / 80) * limit;
    return { x, y: Math.sqrt(x / a) };
  });

  const reset = () => setA(INITIAL_A);

  return (
    <LessonPage
      title="Inverse functions"
      intro="An inverse function swaps every input with its output. On a graph it is the reflection in the line y = x."
      level="grade-12"
      strand="functions"
      plot={
        <PlotCard
          title="A function and its inverse"
          caption="Blue is f(x) = a x squared on x at least 0. Green is its inverse. The dashed line y = x is the mirror. Purple dots mark a matching pair."
          xMin={-1}
          xMax={limit}
          yMin={-1}
          yMax={limit}
          xStep={2}
          yStep={2}
          xLabel="x"
          yLabel="y"
          label={`The function y equals ${formatNumber(a, 1)} x squared for x at least zero, with its inverse y equals the square root of x over ${formatNumber(a, 1)}, both reflected in y equals x.`}
        >
          {({ toX, toY }) => {
            const path = (points: { x: number; y: number }[]) =>
              points
                .map(
                  (point, index) =>
                    `${index === 0 ? "M" : "L"}${toX(point.x)} ${toY(point.y)}`,
                )
                .join(" ");
            return (
              <>
                <line
                  x1={toX(-1)}
                  y1={toY(-1)}
                  x2={toX(limit)}
                  y2={toY(limit)}
                  stroke="var(--ui-muted-foreground)"
                  strokeWidth={1}
                  strokeDasharray="6 4"
                />
                <path
                  d={path(forward)}
                  fill="none"
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={2.5}
                />
                <path
                  d={path(inverse)}
                  fill="none"
                  stroke={DIAGRAM_COLORS.b}
                  strokeWidth={2.5}
                />
                <circle cx={toX(x0)} cy={toY(y0)} r={5} fill={DIAGRAM_COLORS.c} />
                <circle cx={toX(y0)} cy={toY(x0)} r={5} fill={DIAGRAM_COLORS.c} />
              </>
            );
          }}
        </PlotCard>
      }
      working={
        <>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
            <dt className="text-muted-foreground">Scale a</dt>
            <dd className="text-right tabular-nums">{formatNumber(a, 1)}</dd>
            <dt className="text-muted-foreground">Sample input x</dt>
            <dd className="text-right tabular-nums">{formatNumber(x0, 1)}</dd>
            <dt className="text-muted-foreground">Output f(x)</dt>
            <dd className="text-right tabular-nums">{formatNumber(y0, 2)}</dd>
            <dt className="text-muted-foreground">Inverse at that output</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(Math.sqrt(y0 / a), 2)}
            </dd>
            <dt className="text-muted-foreground">Domain of f</dt>
            <dd className="text-right">x is at least 0</dd>
            <dt className="text-muted-foreground">Range of f</dt>
            <dd className="text-right">y is at least 0</dd>
            <dt className="text-muted-foreground">Domain of inverse</dt>
            <dd className="text-right">x is at least 0</dd>
            <dt className="text-muted-foreground">Range of inverse</dt>
            <dd className="text-right">y is at least 0</dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              f(x) = {formatNumber(a, 1)} x² for x at least 0
            </p>
            <p className="break-words">
              To invert, swap x and y: x = {formatNumber(a, 1)} y²
            </p>
            <p className="break-words">
              f⁻¹(x) = sqrt(x / {formatNumber(a, 1)})
            </p>
            <p className="break-words">
              f({formatNumber(x0, 1)}) = {formatNumber(a, 1)} ×{" "}
              {formatNumber(x0 ** 2, 1)} = {formatNumber(y0, 2)}, and f⁻¹(
              {formatNumber(y0, 2)}) = {formatNumber(x0, 2)}
            </p>
            <p className="break-words">
              The point ({formatNumber(x0, 1)}, {formatNumber(y0, 2)}) reflects
              to ({formatNumber(y0, 2)}, {formatNumber(x0, 1)})
            </p>
          </div>
        </>
      }
      controls={
        <>
          <ValueControl
            label="Scale a"
            value={a}
            min={A_MIN}
            max={A_MAX}
            step={0.1}
            onChange={(next) => setA(clamp(next, A_MIN, A_MAX))}
          />
          <ResetButton onClick={reset} />
        </>
      }
      explanation={
        <LessonExplanation
          intro="An inverse function runs a rule backwards. Its graph is the reflection of the original graph in the line y = x."
          example={
            <>
              <p>
                Take f(x) = x squared for x at least 0. The input 2 gives the
                output 4.
              </p>
              <p>
                Swap x and y to get x = y squared, then solve for y. The inverse
                is the square root of x, so f inverse sends 4 back to 2.
              </p>
            </>
          }
          formula="f(x) = ax^2 \ (x \ge 0) \qquad f^{-1}(x) = \sqrt{\frac{x}{a}} \qquad f^{-1}(f(x)) = x"
          tryThis={[
            "Set a to 2. The blue curve rises twice as fast, and the inverse becomes the square root of x divided by the square root of 2.",
            "Keep a at 1 and follow the purple pair. The point (2, 4) reflects to (4, 2) across the dashed line y = x.",
            "Set a to 0.5. The sample point becomes (2, 2), so both purple dots land on the line y = x.",
          ]}
        />
      }
    />
  );
};
