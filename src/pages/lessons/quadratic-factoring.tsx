import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const QuadraticFactoring = () => {
  const [p, setP] = useState(-1);
  const [q, setQ] = useState(3);

  const b = -(p + q);
  const c = p * q;
  const vertexX = (p + q) / 2;
  const vertexY = -((p - q) ** 2) / 4;

  const half = 7;
  const xMin = vertexX - half;
  const xMax = vertexX + half;
  const yMin = Math.min(vertexY - 4, -12);
  const yMax = vertexY + half ** 2 + 2;

  const curve = Array.from({ length: 121 }, (_, index) => {
    const x = xMin + (index / 120) * (xMax - xMin);
    return { x, y: (x - p) * (x - q) };
  });
  return (
    <LessonPage
      title="Factoring and expanding quadratics"
      intro="A quadratic written as (x - p)(x - q) has its roots at p and q. Multiplying the brackets out gives the same curve in expanded form."
      level="grade-11"
      strand="algebra"
      plot={
        <PlotCard
          title="The parabola and its two roots"
          caption="Blue is the parabola. Green dashed marks the axis of symmetry, and the purple dots are the roots where the curve crosses the x axis."
          xMin={xMin}
          xMax={xMax}
          yMin={yMin}
          yMax={yMax}
          xStep={2}
          yStep={10}
          label={`The parabola y equals (x minus ${formatNumber(p, 1)}) times (x minus ${formatNumber(q, 1)}), with roots at ${formatNumber(p, 1)} and ${formatNumber(q, 1)}.`}
        >
          {({ toX, toY }) => (
            <>
              <path
                d={curve
                  .map(
                    (point, index) =>
                      `${index === 0 ? "M" : "L"}${toX(point.x)} ${toY(point.y)}`,
                  )
                  .join(" ")}
                fill="none"
                stroke={DIAGRAM_COLORS.a}
                strokeWidth={2.5}
              />
              <line
                x1={toX(vertexX)}
                y1={toY(yMin)}
                x2={toX(vertexX)}
                y2={toY(yMax)}
                stroke={DIAGRAM_COLORS.b}
                strokeWidth={1.5}
                strokeDasharray="5 4"
              />
              <circle cx={toX(p)} cy={toY(0)} r={5} fill={DIAGRAM_COLORS.c} />
              <circle cx={toX(q)} cy={toY(0)} r={5} fill={DIAGRAM_COLORS.c} />
              <circle
                cx={toX(vertexX)}
                cy={toY(vertexY)}
                r={4}
                fill={DIAGRAM_COLORS.b}
              />
            </>
          )}
        </PlotCard>
      }
      working={
        <>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
            <dt className="text-muted-foreground">Root p</dt>
            <dd className="text-right tabular-nums">{formatNumber(p, 1)}</dd>
            <dt className="text-muted-foreground">Root q</dt>
            <dd className="text-right tabular-nums">{formatNumber(q, 1)}</dd>
            <dt className="text-muted-foreground">Coefficient b</dt>
            <dd className="text-right tabular-nums">{formatNumber(b, 1)}</dd>
            <dt className="text-muted-foreground">Constant c</dt>
            <dd className="text-right tabular-nums">{formatNumber(c, 1)}</dd>
            <dt className="text-muted-foreground">Vertex x</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(vertexX, 2)}
            </dd>
            <dt className="text-muted-foreground">Vertex y</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(vertexY, 2)}
            </dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              Factored: y = (x - {formatNumber(p, 1)})(x - {formatNumber(q, 1)})
            </p>
            <p className="break-words">
              Expanded: y = x^2 + ({formatNumber(b, 1)})x + ({formatNumber(c, 1)})
            </p>
            <p className="break-words">
              Roots come from x - {formatNumber(p, 1)} = 0 and x -{" "}
              {formatNumber(q, 1)} = 0, so x = {formatNumber(p, 1)} or x ={" "}
              {formatNumber(q, 1)}
            </p>
            <p className="break-words">
              b = -(p + q) = {formatNumber(b, 1)} and c = p q ={" "}
              {formatNumber(c, 1)}
            </p>
          </div>
        </>
      }
      controls={
        <>
          <ValueControl
            label="Root p"
            value={p}
            min={-6}
            max={6}
            step={0.1}
            onChange={setP}
          />
          <ValueControl
            label="Root q"
            value={q}
            min={-6}
            max={6}
            step={0.1}
            onChange={setQ}
          />
        </>
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            Factoring reverses expanding. Each bracket gives one root because
            the whole product is zero when either bracket is zero. Expanding
            multiplies the brackets back into the x squared, x and constant
            terms.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            Quadratics model area, braking distance and profit. Factored form
            shows where a quantity is zero, while expanded form shows its growth
            and curvature.
          </p>
        </>
      }
    />
  );
};
