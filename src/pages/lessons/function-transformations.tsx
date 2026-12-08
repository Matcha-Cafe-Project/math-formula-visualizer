import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ResetButton } from "../../components/reset-button.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const INITIAL = { a: 1, h: 0, k: 0 };
const A_MIN = -2;
const A_MAX = 2;
const H_MIN = -6;
const H_MAX = 6;
const K_MIN = -8;
const K_MAX = 8;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const sample = (fn: (x: number) => number) =>
  Array.from({ length: 121 }, (_, index) => {
    const x = -8 + (index / 120) * 16;
    return { x, y: fn(x) };
  });

export const FunctionTransformations = () => {
  const [a, setA] = useState(INITIAL.a);
  const [h, setH] = useState(INITIAL.h);
  const [k, setK] = useState(INITIAL.k);

  const base = sample((x) => x ** 2);
  const moved = sample((x) => a * (x - h) ** 2 + k);
  const ys = [...base, ...moved].map((point) => point.y);
  const yMin = Math.min(0, ...ys) - 2;
  const yMax = Math.max(0, ...ys) + 2;

  const reset = () => {
    setA(INITIAL.a);
    setH(INITIAL.h);
    setK(INITIAL.k);
  };

  return (
    <LessonPage
      title="Function transformations"
      intro="Every change to a function moves or reshapes its graph. The numbers a, h and k stretch, shift and flip the parent curve y = x squared."
      level="grade-11"
      strand="functions"
      plot={
        <PlotCard
          title="The parent curve and the transformed curve"
          caption="Green dashed is the parent y = x squared. Blue is the transformed curve, and the purple dot marks its vertex."
          xMin={-8}
          xMax={8}
          yMin={yMin}
          yMax={yMax}
          xStep={2}
          xLabel="x"
          yLabel="y"
          label={`The parent parabola y equals x squared and the transformed parabola with a ${formatNumber(a, 1)}, h ${formatNumber(h, 1)} and k ${formatNumber(k, 1)}. The vertex is at ${formatNumber(h, 1)}, ${formatNumber(k, 1)}.`}
        >
          {({ toX, toY, width, height, pad }) => {
            const path = (points: { x: number; y: number }[]) =>
              points
                .map(
                  (point, index) =>
                    `${index === 0 ? "M" : "L"}${toX(point.x)} ${toY(point.y)}`,
                )
                .join(" ");
            const vertexAnchor =
              toX(h) > width - pad - 70 ? "end" : "start";
            const vertexOffset = vertexAnchor === "end" ? -8 : 8;
            return (
              <>
                <path
                  d={path(base)}
                  fill="none"
                  stroke={DIAGRAM_COLORS.b}
                  strokeWidth={1.5}
                  strokeDasharray="6 4"
                />
                <path
                  d={path(moved)}
                  fill="none"
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={2.5}
                />
                <circle cx={toX(h)} cy={toY(k)} r={5} fill={DIAGRAM_COLORS.c} />
                <text
                  x={toX(h) + vertexOffset}
                  y={Math.max(
                    pad + 14,
                    Math.min(height - pad - 4, toY(k) - 10),
                  )}
                  textAnchor={vertexAnchor}
                  fill={DIAGRAM_COLORS.edge}
                  fontSize={13}
                >
                  vertex
                </text>
              </>
            );
          }}
        </PlotCard>
      }
      working={
        <>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
            <dt className="text-muted-foreground">Stretch a</dt>
            <dd className="text-right tabular-nums">{formatNumber(a, 1)}</dd>
            <dt className="text-muted-foreground">Horizontal shift h</dt>
            <dd className="text-right tabular-nums">{formatNumber(h, 1)}</dd>
            <dt className="text-muted-foreground">Vertical shift k</dt>
            <dd className="text-right tabular-nums">{formatNumber(k, 1)}</dd>
            <dt className="text-muted-foreground">Vertex</dt>
            <dd className="text-right tabular-nums">
              ({formatNumber(h, 1)}, {formatNumber(k, 1)})
            </dd>
            <dt className="text-muted-foreground">Axis of symmetry</dt>
            <dd className="text-right tabular-nums">x = {formatNumber(h, 1)}</dd>
            <dt className="text-muted-foreground">Vertical intercept</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(a * h ** 2 + k, 2)}
            </dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">Parent: y = x²</p>
            <p className="break-words">
              Transformed: y = {formatNumber(a, 1)}(x - ({formatNumber(h, 1)}))²
              + ({formatNumber(k, 1)})
            </p>
            <p className="break-words">
              At x = 0: y = {formatNumber(a, 1)}({formatNumber(-h, 1)})² + (
              {formatNumber(k, 1)}) = {formatNumber(a * h ** 2 + k, 2)}
            </p>
            <p className="break-words">
              {a < 0
                ? "a flips the curve downward"
                : a === 0
                  ? "a = 0 flattens the curve to a horizontal line"
                  : "a keeps the curve opening upward"}
              , h shifts it sideways, and k shifts it up or down.
            </p>
          </div>
        </>
      }
      controls={
        <>
          <ValueControl
            label="Stretch a"
            value={a}
            min={A_MIN}
            max={A_MAX}
            step={0.1}
            onChange={(next) => setA(clamp(next, A_MIN, A_MAX))}
          />
          <ValueControl
            label="Horizontal shift h"
            value={h}
            min={H_MIN}
            max={H_MAX}
            step={0.1}
            onChange={(next) => setH(clamp(next, H_MIN, H_MAX))}
          />
          <ValueControl
            label="Vertical shift k"
            value={k}
            min={K_MIN}
            max={K_MAX}
            step={0.1}
            onChange={(next) => setK(clamp(next, K_MIN, K_MAX))}
          />
          <ResetButton onClick={reset} />
        </>
      }
      explanation={
        <LessonExplanation
          intro="Adding k shifts a curve up by k. Writing h inside the bracket shifts it right by h, and a stretches, shrinks or flips the parabola."
          example={
            <>
              <p>
                Start with y = x squared. Replace x with x - 3 to shift the curve
                3 units right, then multiply by 2 to stretch it.
              </p>
              <p>
                Subtract 1 to move it down 1 unit. The vertex moves from (0, 0)
                to (3, -1), so the curve is y = 2(x - 3)² - 1.
              </p>
            </>
          }
          formula="y = a(x - h)^2 + k \qquad \text{vertex } (h, k)"
          tryThis={[
            "Set h to 3 and leave k at 0. The curve moves 3 units right, in the direction opposite to the minus sign inside the bracket.",
            "Set a to -1. The parabola flips to open downward while the vertex stays where it is.",
            "Set a to 0.5, h to -2 and k to 4. The curve is wider, and its vertex sits at (-2, 4).",
          ]}
        />
      }
    />
  );
};
