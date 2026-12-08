import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ResetButton } from "../../components/reset-button.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const INITIAL = { m1: 1, b1: -1, m2: -2, b2: 6 };
const M_MIN = -5;
const M_MAX = 5;
const B_MIN = -10;
const B_MAX = 10;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const SimultaneousEquations = () => {
  const [m1, setM1] = useState(INITIAL.m1);
  const [b1, setB1] = useState(INITIAL.b1);
  const [m2, setM2] = useState(INITIAL.m2);
  const [b2, setB2] = useState(INITIAL.b2);

  const sameSlope = Math.abs(m1 - m2) < 1e-9;
  const sameIntercept = Math.abs(b1 - b2) < 1e-9;
  const coincident = sameSlope && sameIntercept;
  const parallel = sameSlope && !coincident;
  const x = sameSlope ? null : (b2 - b1) / (m1 - m2);
  const y = x === null ? null : m1 * x + b1;
  const edgeValues = [
    m1 * -10 + b1,
    m1 * 10 + b1,
    m2 * -10 + b2,
    m2 * 10 + b2,
  ];
  const yMin = Math.min(0, ...edgeValues) - 5;
  const yMax = Math.max(0, ...edgeValues) + 5;
  const inView =
    x !== null && y !== null && x >= -10 && x <= 10 && y >= yMin && y <= yMax;

  const reset = () => {
    setM1(INITIAL.m1);
    setB1(INITIAL.b1);
    setM2(INITIAL.m2);
    setB2(INITIAL.b2);
  };

  return (
    <LessonPage
      title="Simultaneous equations"
      intro="Two linear equations each describe a line. The pair of values that solves both at once is the point where the two lines cross."
      level="grade-11"
      strand="algebra"
      plot={
        <PlotCard
          title="Two lines and their intersection"
          caption="Blue is the first line and green is the second. The purple dot marks the solution where both equations hold. Equal slopes give parallel lines, and equal slopes with equal intercepts give the same line."
          xMin={-10}
          xMax={10}
          yMin={yMin}
          yMax={yMax}
          xStep={2}
          xLabel="x"
          yLabel="y"
          label={
            x === null
              ? coincident
                ? `Both equations describe the same line y equals ${formatNumber(m1, 1)}x plus ${formatNumber(b1, 1)}, so every point on it is a solution.`
                : `Two parallel lines with slopes ${formatNumber(m1, 1)} and ${formatNumber(m2, 1)}, so there is no intersection.`
              : `Two lines meet at x equals ${formatNumber(x, 2)} and y equals ${formatNumber(y ?? 0, 2)}.`
          }
        >
          {({ toX, toY, width, pad }) => (
            <>
              <line
                x1={toX(-10)}
                y1={toY(m1 * -10 + b1)}
                x2={toX(10)}
                y2={toY(m1 * 10 + b1)}
                stroke={DIAGRAM_COLORS.a}
                strokeWidth={2.5}
              />
              <line
                x1={toX(-10)}
                y1={toY(m2 * -10 + b2)}
                x2={toX(10)}
                y2={toY(m2 * 10 + b2)}
                stroke={DIAGRAM_COLORS.b}
                strokeWidth={2.5}
                strokeDasharray={coincident ? "6 4" : undefined}
              />
              {x !== null && y !== null && (
                <>
                  <line
                    x1={toX(x)}
                    y1={toY(yMin)}
                    x2={toX(x)}
                    y2={toY(yMax)}
                    stroke={DIAGRAM_COLORS.c}
                    strokeWidth={1}
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx={toX(x)}
                    cy={toY(y)}
                    r={5}
                    fill={DIAGRAM_COLORS.c}
                  />
                </>
              )}
              {sameSlope && (
                <text
                  x={width / 2}
                  y={pad + 18}
                  textAnchor="middle"
                  fill={DIAGRAM_COLORS.edge}
                  fontSize={13}
                >
                  {coincident ? "same line, infinite solutions" : "parallel, no solution"}
                </text>
              )}
            </>
          )}
        </PlotCard>
      }
      working={
        <>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
            <dt className="text-muted-foreground">First slope m1</dt>
            <dd className="text-right tabular-nums">{formatNumber(m1, 1)}</dd>
            <dt className="text-muted-foreground">First intercept b1</dt>
            <dd className="text-right tabular-nums">{formatNumber(b1, 1)}</dd>
            <dt className="text-muted-foreground">Second slope m2</dt>
            <dd className="text-right tabular-nums">{formatNumber(m2, 1)}</dd>
            <dt className="text-muted-foreground">Second intercept b2</dt>
            <dd className="text-right tabular-nums">{formatNumber(b2, 1)}</dd>
            <dt className="text-muted-foreground">Relationship</dt>
            <dd className="text-right">
              {coincident ? "Same line" : parallel ? "Parallel" : "Intersect"}
            </dd>
            <dt className="text-muted-foreground">Solution x</dt>
            <dd className="text-right tabular-nums">
              {x === null ? "none" : formatNumber(x, 2)}
            </dd>
            <dt className="text-muted-foreground">Solution y</dt>
            <dd className="text-right tabular-nums">
              {y === null ? "none" : formatNumber(y, 2)}
            </dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              y = {formatNumber(m1, 1)}x + ({formatNumber(b1, 1)})
            </p>
            <p className="break-words">
              y = {formatNumber(m2, 1)}x + ({formatNumber(b2, 1)})
            </p>
            {x === null ? (
              <p className="break-words">
                {coincident
                  ? "The slopes and intercepts match, so both equations describe the same line."
                  : "The slopes are equal, so the lines are parallel and never meet."}
              </p>
            ) : (
              <>
                <p className="break-words">
                  {formatNumber(m1, 1)}x + ({formatNumber(b1, 1)}) ={" "}
                  {formatNumber(m2, 1)}x + ({formatNumber(b2, 1)})
                </p>
                <p className="break-words">
                  ({formatNumber(m1 - m2, 1)})x = {formatNumber(b2 - b1, 2)}{" "}
                  so x = {formatNumber(x, 2)}
                </p>
                <p className="break-words">
                  y = {formatNumber(m1, 1)} x {formatNumber(x, 2)} + (
                  {formatNumber(b1, 1)}) = {formatNumber(y ?? 0, 2)}
                </p>
              </>
            )}
          </div>
          <p className="min-h-10 text-xs leading-5 text-muted-foreground">
            {coincident
              ? "The lines are the same, so every point on them solves both equations."
              : parallel
                ? "The lines are parallel, so they never meet."
                : inView
                  ? "The intersection is inside this window."
                  : "The intersection is outside this window."}
          </p>
        </>
      }
      controls={
        <>
          <ValueControl
            label="First slope m1"
            value={m1}
            min={M_MIN}
            max={M_MAX}
            step={0.1}
            onChange={(next) => setM1(clamp(next, M_MIN, M_MAX))}
          />
          <ValueControl
            label="First intercept b1"
            value={b1}
            min={B_MIN}
            max={B_MAX}
            step={0.1}
            onChange={(next) => setB1(clamp(next, B_MIN, B_MAX))}
          />
          <ValueControl
            label="Second slope m2"
            value={m2}
            min={M_MIN}
            max={M_MAX}
            step={0.1}
            onChange={(next) => setM2(clamp(next, M_MIN, M_MAX))}
          />
          <ValueControl
            label="Second intercept b2"
            value={b2}
            min={B_MIN}
            max={B_MAX}
            step={0.1}
            onChange={(next) => setB2(clamp(next, B_MIN, B_MAX))}
          />
          <ResetButton onClick={reset} />
        </>
      }
      explanation={
        <LessonExplanation
          intro="Each equation is a line, and the solution is the point where the lines cross. Setting the two expressions for y equal removes one variable."
          example={
            <>
              <p>
                Take y = x - 1 and y = -2x + 6. Setting them equal gives x - 1 =
                -2x + 6, so 3x = 7 and x = 2.33.
              </p>
              <p>
                Substitute back: y = 2.33 - 1 = 1.33. The two lines meet at
                (2.33, 1.33).
              </p>
            </>
          }
          formula="y = m_1 x + b_1 \qquad y = m_2 x + b_2 \qquad x = \frac{b_2 - b_1}{m_1 - m_2}"
          tryThis={[
            "Set m1 to 2 with m2 at -2. The lines cross at x = 1.75, and the purple dot moves to the left.",
            "Set m2 to 1 so both slopes are 1. The lines are parallel and the plot shows no intersection. Then set b2 to -1 to make them the same line.",
            "Set b1 to 0 and b2 to 0. Both lines pass through the origin, so they cross at (0, 0).",
          ]}
        />
      }
    />
  );
};
