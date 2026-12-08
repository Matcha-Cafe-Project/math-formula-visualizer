import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const sample = (fn: (x: number) => number) =>
  Array.from({ length: 121 }, (_, index) => {
    const x = -8 + (index / 120) * 16;
    return { x, y: fn(x) };
  });

export const FunctionTransformations = () => {
  const [a, setA] = useState(1);
  const [h, setH] = useState(0);
  const [k, setK] = useState(0);

  const base = sample((x) => x ** 2);
  const moved = sample((x) => a * (x - h) ** 2 + k);
  const ys = [...base, ...moved].map((point) => point.y);
  const yMin = Math.min(0, ...ys) - 2;
  const yMax = Math.max(0, ...ys) + 2;

  return (
    <LessonPage
      title="Function transformations"
      intro="Every change to a function moves or reshapes its graph. The numbers a, h and k stretch, shift and flip the parent curve y = x squared."
      level="grade-11"
      strand="functions"
      plot={
        <PlotCard
          title="The parent curve and the transformed curve"
          caption="Green dashed is the parent y = x squared. Blue is the transformed curve and the purple dot marks its vertex."
          xMin={-8}
          xMax={8}
          yMin={yMin}
          yMax={yMax}
          xStep={2}
          label={`The parent parabola y equals x squared and the transformed parabola with a ${formatNumber(a, 1)}, h ${formatNumber(h, 1)} and k ${formatNumber(k, 1)}. The vertex is at ${formatNumber(h, 1)}, ${formatNumber(k, 1)}.`}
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
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">Parent: y = x^2</p>
            <p className="break-words">
              Transformed: y = {formatNumber(a, 1)}(x - ({formatNumber(h, 1)}))^2
              + ({formatNumber(k, 1)})
            </p>
            <p className="break-words">
              At x = 0: y = {formatNumber(a, 1)}({formatNumber(-h, 1)})^2 + (
              {formatNumber(k, 1)}) = {formatNumber(a * h ** 2 + k, 2)}
            </p>
            <p className="break-words">
              a {a < 0 ? "flips the curve downward" : "keeps the curve opening upward"}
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
            min={-2}
            max={2}
            step={0.1}
            onChange={setA}
          />
          <ValueControl
            label="Horizontal shift h"
            value={h}
            min={-6}
            max={6}
            step={0.1}
            onChange={setH}
          />
          <ValueControl
            label="Vertical shift k"
            value={k}
            min={-8}
            max={8}
            step={0.1}
            onChange={setK}
          />
        </>
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            A transformation changes a graph without changing its shape class.
            Multiplying by a stretches it away from the x axis, a negative a
            flips it, h moves it left or right, and k moves it up or down.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            Graphs of projectiles, bridges and satellite dishes are shifted
            parabolas. Recognising the form lets you read the vertex and the
            stretch directly from the equation.
          </p>
        </>
      }
    />
  );
};
