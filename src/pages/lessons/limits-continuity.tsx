import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const LimitsContinuity = () => {
  const [a, setA] = useState(1);
  const [approach, setApproach] = useState(3);

  const limit = 2 * a;
  const value = Math.abs(approach - a) < 1e-9 ? null : approach + a;

  return (
    <LessonPage
      title="Limits and continuity"
      intro="The expression (x^2 - a^2) / (x - a) simplifies to x + a, but the original is undefined at x = a. A limit describes the value the graph heads toward, even when the point itself is missing."
      level="grade-12"
      strand="calculus"
      plot={
        <PlotCard
          title="f(x) = (x^2 - a^2) / (x - a)"
          caption="Blue is the line y = x + a. The hollow purple circle is the hole at x = a. The filled purple point marks the approach value."
          xMin={-6}
          xMax={6}
          yMin={-12}
          yMax={12}
          xStep={2}
          yStep={4}
          label={`Line y equals x plus ${formatNumber(a, 1)} with a hole at x equals ${formatNumber(a, 1)}. The function approaches ${formatNumber(limit, 2)} there. The approach x is ${formatNumber(approach, 1)}.`}
        >
          {({ toX, toY }) => (
            <>
              <line
                x1={toX(-6)}
                y1={toY(-6 + a)}
                x2={toX(6)}
                y2={toY(6 + a)}
                stroke={DIAGRAM_COLORS.a}
                strokeWidth={2.5}
              />
              <line
                x1={toX(approach)}
                y1={toY(-12)}
                x2={toX(approach)}
                y2={toY(12)}
                stroke={DIAGRAM_COLORS.b}
                strokeWidth={1.5}
                strokeDasharray="5 4"
              />
              <circle
                cx={toX(a)}
                cy={toY(limit)}
                r={6}
                fill="var(--layer)"
                stroke={DIAGRAM_COLORS.c}
                strokeWidth={2.5}
              />
              {value !== null && (
                <circle
                  cx={toX(approach)}
                  cy={toY(value)}
                  r={5}
                  fill={DIAGRAM_COLORS.c}
                />
              )}
            </>
          )}
        </PlotCard>
      }
      working={
        <>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
            <dt className="text-muted-foreground">a</dt>
            <dd className="text-right tabular-nums">{formatNumber(a, 1)}</dd>
            <dt className="text-muted-foreground">Approach x</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(approach, 1)}
            </dd>
            <dt className="text-muted-foreground">Limit as x approaches a</dt>
            <dd className="text-right tabular-nums">{formatNumber(limit, 2)}</dd>
            <dt className="text-muted-foreground">Value at approach x</dt>
            <dd className="text-right tabular-nums">
              {value === null ? "undefined" : formatNumber(value, 2)}
            </dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              f(x) = (x^2 - {formatNumber(a * a, 2)}) / (x -{" "}
              {formatNumber(a, 1)})
            </p>
            <p className="break-words">
              f(x) = (x - {formatNumber(a, 1)})(x + {formatNumber(a, 1)}) / (x
              - {formatNumber(a, 1)})
            </p>
            <p className="break-words">
              f(x) = x + {formatNumber(a, 1)}, with a hole at x ={" "}
              {formatNumber(a, 1)}
            </p>
            <p className="break-words">
              limit = {formatNumber(a, 1)} + {formatNumber(a, 1)} ={" "}
              {formatNumber(limit, 2)}
            </p>
            {value === null && (
              <p className="break-words">
                At x = {formatNumber(a, 1)} the original function divides by
                zero, so it is undefined there.
              </p>
            )}
          </div>
        </>
      }
      controls={
        <>
          <ValueControl
            label="Parameter a"
            value={a}
            min={-5}
            max={5}
            step={0.1}
            onChange={setA}
          />
          <ValueControl
            label="Approach x"
            value={approach}
            min={-6}
            max={6}
            step={0.1}
            onChange={setApproach}
          />
        </>
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            A limit is the value a function approaches as its input gets closer
            to a point. The function does not have to equal that value at the
            point, and here it cannot, because the formula divides by zero at x
            = a.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            A function is continuous when its graph has no hole or jump.
            Continuity lets you evaluate a function by substituting the input,
            and limits are the tool that defines the derivative.
          </p>
        </>
      }
    />
  );
};
