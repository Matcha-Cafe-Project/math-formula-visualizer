import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const SimultaneousEquations = () => {
  const [m1, setM1] = useState(1);
  const [b1, setB1] = useState(-1);
  const [m2, setM2] = useState(-2);
  const [b2, setB2] = useState(6);

  const parallel = Math.abs(m1 - m2) < 1e-9;
  const x = parallel ? null : (b2 - b1) / (m1 - m2);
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

  return (
    <LessonPage
      title="Simultaneous equations"
      intro="Two linear equations each describe a line. The pair of values that solves both at once is the point where the two lines cross."
      level="grade-11"
      strand="algebra"
      plot={
        <PlotCard
          title="Two lines and their intersection"
          caption="Blue is the first line and green is the second. The purple dot marks the solution where both equations hold."
          xMin={-10}
          xMax={10}
          yMin={yMin}
          yMax={yMax}
          xStep={2}
          
          label={
            x === null
              ? `Two parallel lines with slopes ${formatNumber(m1, 1)} and ${formatNumber(m2, 1)}, so there is no single intersection.`
              : `Two lines meet at x equals ${formatNumber(x, 2)} and y equals ${formatNumber(y ?? 0, 2)}.`
          }
        >
          {({ toX, toY }) => (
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
                The slopes are equal, so the lines are parallel and never meet.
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
            {x === null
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
            min={-5}
            max={5}
            step={0.1}
            onChange={setM1}
          />
          <ValueControl
            label="First intercept b1"
            value={b1}
            min={-10}
            max={10}
            step={0.1}
            onChange={setB1}
          />
          <ValueControl
            label="Second slope m2"
            value={m2}
            min={-5}
            max={5}
            step={0.1}
            onChange={setM2}
          />
          <ValueControl
            label="Second intercept b2"
            value={b2}
            min={-10}
            max={10}
            step={0.1}
            onChange={setB2}
          />
        </>
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            Each equation is a condition. A solution must satisfy both, so it
            sits on both lines. Setting the two expressions for y equal removes
            one variable and leaves an equation in x.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            Simultaneous equations solve break-even points, mixtures and
            networks. Two lines with the same slope are parallel, while the same
            line twice has infinitely many shared points.
          </p>
        </>
      }
    />
  );
};
