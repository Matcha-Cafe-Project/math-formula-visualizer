import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const LinearEquations = () => {
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [c, setC] = useState(11);

  const solution = (c - b) / a;
  const leftValue = a * -10 + b;
  const rightValue = a * 10 + b;
  const yMin = Math.min(leftValue, rightValue, c) - 5;
  const yMax = Math.max(leftValue, rightValue, c) + 5;
  const solutionInView = solution >= -10 && solution <= 10;

  return (
    <LessonPage
      title="Rearranging and solving linear equations"
      intro="A linear equation asks which x makes both sides equal. Move the constants to one side and divide by the coefficient of x."
      level="grade-10"
      strand="algebra"
      plot={
        <PlotCard
          title="Both sides of the equation"
          caption="Blue is the left side ax + b. Green is the right side c. They meet at the solution."
          xMin={-10}
          xMax={10}
          yMin={yMin}
          yMax={yMax}
          xStep={2}
          label={`Left side ${formatNumber(a, 1)}x plus ${formatNumber(b, 1)} and right side ${formatNumber(c, 1)} meet at x equals ${formatNumber(solution, 2)}.`}
        >
          {({ toX, toY }) => (
            <>
              <line
                x1={toX(-10)}
                y1={toY(a * -10 + b)}
                x2={toX(10)}
                y2={toY(a * 10 + b)}
                stroke={DIAGRAM_COLORS.a}
                strokeWidth={2.5}
              />
              <line
                x1={toX(-10)}
                y1={toY(c)}
                x2={toX(10)}
                y2={toY(c)}
                stroke={DIAGRAM_COLORS.b}
                strokeWidth={2}
              />
              {solutionInView && (
                <>
                  <line
                    x1={toX(solution)}
                    y1={toY(yMin)}
                    x2={toX(solution)}
                    y2={toY(yMax)}
                    stroke={DIAGRAM_COLORS.c}
                    strokeWidth={1.5}
                    strokeDasharray="5 4"
                  />
                  <circle
                    cx={toX(solution)}
                    cy={toY(c)}
                    r={5}
                    fill={DIAGRAM_COLORS.c}
                  />
                </>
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
            <dt className="text-muted-foreground">b</dt>
            <dd className="text-right tabular-nums">{formatNumber(b, 1)}</dd>
            <dt className="text-muted-foreground">c</dt>
            <dd className="text-right tabular-nums">{formatNumber(c, 1)}</dd>
            <dt className="text-muted-foreground">Solution x</dt>
            <dd className="text-right tabular-nums">{formatNumber(solution, 2)}</dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              {formatNumber(a, 1)}x + {formatNumber(b, 1)} = {formatNumber(c, 1)}
            </p>
            <p className="break-words">
              {formatNumber(a, 1)}x = {formatNumber(c, 1)} - ({formatNumber(b, 1)}) ={" "}
              {formatNumber(c - b, 2)}
            </p>
            <p className="break-words">
              x = {formatNumber(c - b, 2)} / {formatNumber(a, 1)} ={" "}
              {formatNumber(solution, 2)}
            </p>
          </div>
        </>
      }
      controls={
        <>
          <ValueControl
            label="Coefficient a"
            value={a}
            min={0.1}
            max={5}
            step={0.1}
            onChange={setA}
          />
          <ValueControl
            label="Constant b"
            value={b}
            min={-20}
            max={20}
            step={0.1}
            onChange={setB}
          />
          <ValueControl
            label="Right side c"
            value={c}
            min={-20}
            max={20}
            step={0.1}
            onChange={setC}
          />
        </>
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            An equation is a balance. Whatever you do to one side you must do to
            the other. Subtract b from both sides, then divide both sides by a.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            Linear equations model steady change, such as a fixed fee plus a rate
            per hour, and they give the break-even point between two costs.
          </p>
        </>
      }
    />
  );
};
