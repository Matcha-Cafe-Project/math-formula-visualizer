import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ResetButton } from "../../components/reset-button.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const INITIAL = { a: 2, b: 3, c: 11 };
const A_MIN = 0.1;
const A_MAX = 5;
const B_MIN = -20;
const B_MAX = 20;
const C_MIN = -20;
const C_MAX = 20;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const LinearEquations = () => {
  const [a, setA] = useState(INITIAL.a);
  const [b, setB] = useState(INITIAL.b);
  const [c, setC] = useState(INITIAL.c);

  const solution = (c - b) / a;
  const leftValue = a * -10 + b;
  const rightValue = a * 10 + b;
  const yMin = Math.min(leftValue, rightValue, c) - 5;
  const yMax = Math.max(leftValue, rightValue, c) + 5;
  const solutionInView = solution >= -10 && solution <= 10;

  const reset = () => {
    setA(INITIAL.a);
    setB(INITIAL.b);
    setC(INITIAL.c);
  };

  return (
    <LessonPage
      title="Rearranging and solving linear equations"
      intro="A linear equation asks which x makes both sides equal. Move the constants to one side and divide by the coefficient of x."
      level="grade-10"
      strand="algebra"
      plot={
        <PlotCard
          title="Both sides of the equation"
          caption="Blue is the left side ax + b. Green is the right side c. They meet at the solution, marked with the purple dot."
          xMin={-10}
          xMax={10}
          yMin={yMin}
          yMax={yMax}
          xStep={2}
          xLabel="x"
          yLabel="Value"
          label={`Left side ${formatNumber(a, 1)}x plus ${formatNumber(b, 1)} and right side ${formatNumber(c, 1)} meet at x equals ${formatNumber(solution, 2)}.`}
        >
          {({ toX, toY, width, pad }) => {
            const anchor = toX(solution) > width - pad - 70 ? "end" : "start";
            const offset = anchor === "end" ? -8 : 8;
            return (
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
                    <text
                      x={toX(solution) + offset}
                      y={Math.max(pad + 14, toY(c) - 10)}
                      textAnchor={anchor}
                      fill={DIAGRAM_COLORS.edge}
                      fontSize={13}
                    >
                      solution
                    </text>
                  </>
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
          <p className="min-h-10 text-xs leading-5 text-muted-foreground">
            {solutionInView
              ? "The intersection is inside this window. The coefficient a is never zero, so the equation always has one solution."
              : "The solution is outside this window. The coefficient a is never zero, so the equation still has one solution."}
          </p>
        </>
      }
      controls={
        <>
          <ValueControl
            label="Coefficient a"
            value={a}
            min={A_MIN}
            max={A_MAX}
            step={0.1}
            onChange={(next) => setA(clamp(next, A_MIN, A_MAX))}
          />
          <ValueControl
            label="Constant b"
            value={b}
            min={B_MIN}
            max={B_MAX}
            step={0.1}
            onChange={(next) => setB(clamp(next, B_MIN, B_MAX))}
          />
          <ValueControl
            label="Right side c"
            value={c}
            min={C_MIN}
            max={C_MAX}
            step={0.1}
            onChange={(next) => setC(clamp(next, C_MIN, C_MAX))}
          />
          <ResetButton onClick={reset} />
        </>
      }
      explanation={
        <LessonExplanation
          intro="A linear equation asks which x makes the left side equal the right side. Subtract the constant, then divide by the coefficient of x."
          example={
            <>
              <p>
                Take 2x + 3 = 11. Subtract 3 from both sides to get 2x = 8.
              </p>
              <p>
                Divide both sides by 2 to get x = 4. Check: 2 times 4 plus 3
                equals 11.
              </p>
            </>
          }
          formula="ax + b = c \qquad x = \frac{c - b}{a}"
          tryThis={[
            "Set a to 0.5 with b at 3 and c at 11. The line is flatter, so the solution moves to x = 16, outside this window.",
            "Set b to -3 with c at 11 and a at 2. The solution becomes x = 7, and the blue line crosses the green line further right.",
            "Set c to 3 while b is 3. The solution is x = 0, so the two lines meet on the y axis.",
          ]}
        />
      }
    />
  );
};
