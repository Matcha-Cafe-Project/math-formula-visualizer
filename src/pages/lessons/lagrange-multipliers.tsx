import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const LagrangeMultipliers = () => (
  <CurveLesson
    title="Lagrange multipliers"
    intro="To find the best value along a constraint, match the gradient of the target with the gradient of the constraint. Change the target and the circle and watch the best point move."
    level="uni-4"
    strand="multivariable"
    params={[
      { key: "a", label: "Target x weight", min: -2, max: 2, step: 0.1, initial: 1 },
      { key: "b", label: "Target y weight", min: -2, max: 2, step: 0.1, initial: 1 },
      { key: "r", label: "Constraint radius", min: 1, max: 5, step: 0.1, initial: 3 },
    ]}
    build={({ a, b, r }) => {
      const length = Math.hypot(a, b);
      const valid = length > 1e-6;
      const x = valid ? (a / length) * r : 0;
      const y = valid ? (b / length) * r : 0;
      const value = a * x + b * y;
      const lambda = valid ? length / (2 * r) : null;
      const tangentX = -b / (valid ? length : 1);
      const tangentY = a / (valid ? length : 1);
      return {
        xMin: -6,
        xMax: 6,
        yMin: -6,
        yMax: 6,
        xStep: 2,
        yStep: 2,
        xLabel: "x (units)",
        yLabel: "y (units)",
        extra: ({ toX, toY }) => (
          <>
            <circle cx={toX(0)} cy={toY(0)} r={toX(r) - toX(0)} fill="none" stroke={DIAGRAM_COLORS.b} strokeWidth={2} />
            {valid && (
              <>
                <line
                  x1={toX(x - tangentX * 2.6)}
                  y1={toY(y - tangentY * 2.6)}
                  x2={toX(x + tangentX * 2.6)}
                  y2={toY(y + tangentY * 2.6)}
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={1.5}
                  strokeDasharray="5 4"
                />
                <line x1={toX(0)} y1={toY(0)} x2={toX(x)} y2={toY(y)} stroke={DIAGRAM_COLORS.a} strokeWidth={2} />
              </>
            )}
            <circle cx={toX(x)} cy={toY(y)} r={5} fill={DIAGRAM_COLORS.c} />
            <circle cx={toX(0)} cy={toY(0)} r={3.5} fill={DIAGRAM_COLORS.c} />
          </>
        ),
        plotTitle: "The constraint circle and the best point",
        caption: "Green is the constraint circle. Blue is the level line of the target at the best point. The purple dot is the optimum, where the two gradients point the same way.",
        plotLabel: `Maximising ${formatNumber(a, 1)} x plus ${formatNumber(b, 1)} y on a circle of radius ${formatNumber(r, 1)}. The best point is ${formatNumber(x, 2)}, ${formatNumber(y, 2)}.`,
        rows: [
          { label: "Target weights", value: `(${formatNumber(a, 1)}, ${formatNumber(b, 1)})` },
          { label: "Radius r", value: formatNumber(r, 1) },
          { label: "Best point x", value: formatNumber(x, 2) },
          { label: "Best point y", value: formatNumber(y, 2) },
          { label: "Best value", value: formatNumber(value, 2) },
          { label: "Multiplier lambda", value: lambda === null ? "none" : formatNumber(lambda, 3) },
        ],
        steps: (
          <>
            <p className="break-words">
              Target f(x, y) = a x + b y, constraint g(x, y) = x² + y² = r².
            </p>
            <p className="break-words">
              Set gradient f = lambda gradient g: (a, b) = lambda (2x, 2y).
            </p>
            <p className="break-words">
              {valid
                ? `The best point lies in the direction (a, b) at radius r, so x = ${formatNumber(x, 2)} and y = ${formatNumber(y, 2)}.`
                : "Both target weights are zero, so every point on the circle has the same value."}
            </p>
            <p className="break-words">
              {lambda === null
                ? "There is no unique best point."
                : `lambda = |(a, b)| / (2r) = ${formatNumber(lambda, 3)}`}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="A Lagrange multiplier finds the best point along a constraint by matching the target gradient to a multiple of the constraint gradient. On a circle the best point points the same way as the target weights."
        example={
          <>
            <p>
              Maximise f = x + y on the circle x² + y² = 9. The best point is
              (2.12, 2.12) at radius 3, where f = 4.24 and lambda = 0.236.
            </p>
            <p>
              Change the target to f = 2x + y on the same circle. The best
              point shifts to (2.68, 1.34) and f rises to 6.71.
            </p>
          </>
        }
        formula="\nabla f = \lambda \nabla g \qquad (a, b) = \lambda (2x, 2y)"
        tryThis={[
          "Set both weights to 1 and the radius to 3. The best point sits at (2.12, 2.12) and the multiplier is 0.236.",
          "Set the x weight to 0 and keep the y weight at 1. The best point moves to (0, r) at the top of the circle.",
          "Set both weights to 0. Every point on the circle gives the same value, so the multiplier row reads none.",
        ]}
      />
    }
  />
);
