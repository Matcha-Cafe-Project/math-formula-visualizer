import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";


export const InverseFunctions = () => {
  const [a, setA] = useState(1);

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
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              f(x) = {formatNumber(a, 1)} x^2 for x at least 0
            </p>
            <p className="break-words">
              To invert, swap x and y: x = {formatNumber(a, 1)} y^2
            </p>
            <p className="break-words">
              f^-1(x) = sqrt(x / {formatNumber(a, 1)})
            </p>
            <p className="break-words">
              f({formatNumber(x0, 1)}) = {formatNumber(a, 1)} x{" "}
              {formatNumber(x0 ** 2, 1)} = {formatNumber(y0, 2)}, and
              f^-1({formatNumber(y0, 2)}) = {formatNumber(x0, 2)}
            </p>
            <p className="break-words">
              The point ({formatNumber(x0, 1)}, {formatNumber(y0, 2)}) reflects
              to ({formatNumber(y0, 2)}, {formatNumber(x0, 1)})
            </p>
          </div>
        </>
      }
      controls={
        <ValueControl
          label="Scale a"
          value={a}
          min={0.2}
          max={3}
          step={0.1}
          onChange={setA}
        />
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            A function turns an input into an output. Its inverse runs the rule
            backwards, so applying one then the other returns the starting
            value. The graph reflects because swapping x and y swaps the axes.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            The square function only has an inverse when its domain is limited
            to x at least 0. Inverses convert between units, decode signals and
            undo encryption steps.
          </p>
        </>
      }
    />
  );
};
