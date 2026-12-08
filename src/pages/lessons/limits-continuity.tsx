import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ResetButton } from "../../components/reset-button.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const INITIAL_A = 1;
const INITIAL_APPROACH = 3;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const LimitsContinuity = () => {
  const [a, setA] = useState(INITIAL_A);
  const [approach, setApproach] = useState(INITIAL_APPROACH);

  const limit = 2 * a;
  const atHole = Math.abs(approach - a) < 1e-9;
  const value = atHole ? null : approach + a;
  const leftLimit = 2 * a;
  const rightLimit = 2 * a;

  const reset = () => {
    setA(INITIAL_A);
    setApproach(INITIAL_APPROACH);
  };

  return (
    <LessonPage
      title="Limits and continuity"
      intro="The fraction with x squared minus a squared over x minus a simplifies to x plus a, but the original is undefined at x equals a. A limit describes the value the graph heads toward even when the point itself is missing."
      level="grade-12"
      strand="calculus"
      plot={
        <PlotCard
          title="f(x) = (x² − a²) / (x − a)"
          caption="Blue is the line y = x + a. The hollow purple circle is the hole at x = a. A filled purple point marks the approach value when it is away from the hole."
          xMin={-6}
          xMax={6}
          yMin={-12}
          yMax={12}
          xStep={2}
          yStep={4}
          xLabel="x"
          yLabel="f(x)"
          label={`Line y equals x plus ${formatNumber(a, 1)} with a hole at x equals ${formatNumber(a, 1)}. The function approaches ${formatNumber(limit, 2)} there. The approach x is ${formatNumber(approach, 1)}.`}
        >
          {({ toX, toY, width, height, pad }) => {
            const holeX = toX(a);
            const holeY = toY(limit);
            const holeRight = holeX < width - pad - 160;
            const holeLabelX = holeRight ? holeX + 9 : holeX - 9;
            const holeLabelY = Math.min(
              height - pad - 6,
              Math.max(pad + 12, holeY - 10),
            );

            return (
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
                  cx={holeX}
                  cy={holeY}
                  r={6}
                  fill="var(--layer)"
                  stroke={DIAGRAM_COLORS.c}
                  strokeWidth={2.5}
                />
                <text
                  x={holeLabelX}
                  y={holeLabelY}
                  fill={DIAGRAM_COLORS.edge}
                  fontSize={12}
                  textAnchor={holeRight ? "start" : "end"}
                >
                  hole at ({formatNumber(a, 1)}, {formatNumber(limit, 2)})
                </text>
                {value !== null && (
                  <circle
                    cx={toX(approach)}
                    cy={toY(value)}
                    r={5}
                    fill={DIAGRAM_COLORS.c}
                  />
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
            <dt className="text-muted-foreground">Approach x</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(approach, 1)}
            </dd>
            <dt className="text-muted-foreground">Left limit as x → a⁻</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(leftLimit, 2)}
            </dd>
            <dt className="text-muted-foreground">Right limit as x → a⁺</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(rightLimit, 2)}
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
              f(x) = (x² − {formatNumber(a * a, 2)}) / (x −{" "}
              {formatNumber(a, 1)})
            </p>
            <p className="break-words">
              f(x) = (x − {formatNumber(a, 1)})(x + {formatNumber(a, 1)}) / (x
              − {formatNumber(a, 1)})
            </p>
            <p className="break-words">
              f(x) = x + {formatNumber(a, 1)}, with a hole at x ={" "}
              {formatNumber(a, 1)}
            </p>
            <p className="break-words">
              left limit = right limit = {formatNumber(a, 1)} +{" "}
              {formatNumber(a, 1)} = {formatNumber(limit, 2)}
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
            onChange={(next) => setA(clamp(next, -5, 5))}
          />
          <ValueControl
            label="Approach x"
            value={approach}
            min={-6}
            max={6}
            step={0.1}
            onChange={(next) => setApproach(clamp(next, -6, 6))}
          />
          <ResetButton onClick={reset} />
        </>
      }
      explanation={
        <LessonExplanation
          intro="A limit is the value a function approaches as the input nears a point. Here the formula divides by zero at x equals a, yet the graph still heads toward one value."
          example={
            <>
              <p>
                Take a = 1 and approach x = 3. The function gives (9 − 1) / (3 −
                1) = 8 / 2 = 4, and the simplified line x + a gives 3 + 1 = 4.
              </p>
              <p>
                At x = 1 the original formula divides by zero. Both one-sided
                limits equal 2a = 2, so the graph has a hole at (1, 2) rather
                than a jump.
              </p>
            </>
          }
          formula="\lim_{x\to a}\frac{x^2-a^2}{x-a}=\lim_{x\to a}(x+a)=2a"
          tryThis={[
            "Set a to -3. The hole moves to x = -3 at y = -6, and both one-sided limits stay at -6.",
            "Set approach x equal to a. The function is undefined there, but the limit still reads 2a.",
            "Set approach x to 5 with a = 1. The point sits on the line at y = 6, which shows the limit value away from the hole.",
          ]}
        />
      }
    />
  );
};
