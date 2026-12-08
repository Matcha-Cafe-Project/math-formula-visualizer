import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ResetButton } from "../../components/reset-button.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const INITIAL = { p: -1, q: 3 };
const ROOT_MIN = -6;
const ROOT_MAX = 6;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const QuadraticFactoring = () => {
  const [p, setP] = useState(INITIAL.p);
  const [q, setQ] = useState(INITIAL.q);

  const b = -(p + q);
  const c = p * q;
  const vertexX = (p + q) / 2;
  const vertexY = -((p - q) ** 2) / 4;
  const doubleRoot = Math.abs(p - q) < 1e-9;

  const half = 7;
  const xMin = vertexX - half;
  const xMax = vertexX + half;
  const yMin = Math.min(vertexY - 4, -12);
  const yMax = vertexY + half ** 2 + 2;

  const curve = Array.from({ length: 121 }, (_, index) => {
    const x = xMin + (index / 120) * (xMax - xMin);
    return { x, y: (x - p) * (x - q) };
  });

  const reset = () => {
    setP(INITIAL.p);
    setQ(INITIAL.q);
  };

  return (
    <LessonPage
      title="Factoring and expanding quadratics"
      intro="A quadratic written as (x - p)(x - q) has its roots at p and q. Multiplying the brackets out gives the same curve in expanded form."
      level="grade-11"
      strand="algebra"
      plot={
        <PlotCard
          title="The parabola and its two roots"
          caption="Blue is the parabola. Green dashed marks the axis of symmetry, and the purple dots are the roots where the curve meets the x axis."
          xMin={xMin}
          xMax={xMax}
          yMin={yMin}
          yMax={yMax}
          xStep={2}
          yStep={10}
          xLabel="x"
          yLabel="y"
          label={`The parabola y equals (x minus ${formatNumber(p, 1)}) times (x minus ${formatNumber(q, 1)}), with roots at ${formatNumber(p, 1)} and ${formatNumber(q, 1)}.`}
        >
          {({ toX, toY, width, height, pad }) => {
            const place = (x: number, halfWidth: number) => {
              const px = toX(x);
              if (px < pad + halfWidth) {
                return { x: pad + 4, anchor: "start" as const };
              }
              if (px > width - pad - halfWidth) {
                return { x: width - pad - 4, anchor: "end" as const };
              }
              return { x: px, anchor: "middle" as const };
            };
            const rootLabelY = Math.max(pad + 12, toY(0) - 10);
            const vertexLabelY =
              vertexY > 0
                ? Math.max(pad + 12, toY(vertexY) - 14)
                : Math.min(height - pad - 4, toY(vertexY) + 22);
            const pLabel = place(p, 32);
            const qLabel = place(q, 32);
            const vertexLabel = place(vertexX, 90);
            const doubleLabel = place(vertexX, 110);
            return (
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
                {!doubleRoot && (
                  <circle cx={toX(q)} cy={toY(0)} r={5} fill={DIAGRAM_COLORS.c} />
                )}
                <circle
                  cx={toX(vertexX)}
                  cy={toY(vertexY)}
                  r={4}
                  fill={DIAGRAM_COLORS.b}
                />
                {doubleRoot ? (
                  <text
                    x={doubleLabel.x}
                    y={rootLabelY}
                    textAnchor={doubleLabel.anchor}
                    fill={DIAGRAM_COLORS.edge}
                    fontSize={13}
                  >
                    double root and vertex ({formatNumber(p, 1)}, 0)
                  </text>
                ) : (
                  <>
                    <text
                      x={pLabel.x}
                      y={rootLabelY}
                      textAnchor={pLabel.anchor}
                      fill={DIAGRAM_COLORS.edge}
                      fontSize={13}
                    >
                      x = {formatNumber(p, 1)}
                    </text>
                    <text
                      x={qLabel.x}
                      y={rootLabelY}
                      textAnchor={qLabel.anchor}
                      fill={DIAGRAM_COLORS.edge}
                      fontSize={13}
                    >
                      x = {formatNumber(q, 1)}
                    </text>
                    <text
                      x={vertexLabel.x}
                      y={vertexLabelY}
                      textAnchor={vertexLabel.anchor}
                      fill={DIAGRAM_COLORS.edge}
                      fontSize={13}
                    >
                      vertex ({formatNumber(vertexX, 2)},{" "}
                      {formatNumber(vertexY, 2)})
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
              Expanded: y = x² + ({formatNumber(b, 1)})x + ({formatNumber(c, 1)})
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
            min={ROOT_MIN}
            max={ROOT_MAX}
            step={0.1}
            onChange={(next) => setP(clamp(next, ROOT_MIN, ROOT_MAX))}
          />
          <ValueControl
            label="Root q"
            value={q}
            min={ROOT_MIN}
            max={ROOT_MAX}
            step={0.1}
            onChange={(next) => setQ(clamp(next, ROOT_MIN, ROOT_MAX))}
          />
          <ResetButton onClick={reset} />
        </>
      }
      explanation={
        <LessonExplanation
          intro="A quadratic in factored form is zero when either bracket is zero. Expanding multiplies the brackets into x squared, x and constant terms."
          example={
            <>
              <p>
                Take (x + 1)(x - 3). Each bracket is zero at x = -1 and x = 3, so
                those are the roots.
              </p>
              <p>
                Multiplying out gives x² - 2x - 3. The vertex sits halfway
                between the roots at x = 1, where y = -4.
              </p>
            </>
          }
          formula="y = (x - p)(x - q) = x^2 + bx + c \qquad b = -(p + q) \qquad c = pq"
          tryThis={[
            "Set both roots to 3. The two purple dots merge into one double root, and the vertex touches the x axis.",
            "Set p to -4 and q to 2. The axis of symmetry moves to x = -1 and the vertex drops to y = -9.",
            "Set p to 0 and q to 5. One root sits at the origin, and the constant c equals 0, so the curve passes through (0, 0).",
          ]}
        />
      }
    />
  );
};
