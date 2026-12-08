import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const arrow = (
  toX: (x: number) => number,
  toY: (y: number) => number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
) => {
  const endX = toX(x2);
  const endY = toY(y2);
  const angle = Math.atan2(endY - toY(y1), endX - toX(x1));
  return (
    <g>
      <line x1={toX(x1)} y1={toY(y1)} x2={endX} y2={endY} stroke={color} strokeWidth={2.5} />
      <polygon
        points={`${endX},${endY} ${endX - 10 * Math.cos(angle - 0.4)},${endY - 10 * Math.sin(angle - 0.4)} ${endX - 10 * Math.cos(angle + 0.4)},${endY - 10 * Math.sin(angle + 0.4)}`}
        fill={color}
      />
    </g>
  );
};

export const GradientDirectional = () => (
  <CurveLesson
    title="Gradient and directional derivative"
    intro="The gradient points in the steepest uphill direction. A directional derivative measures the slope in any direction you choose."
    level="uni-2"
    strand="multivariable"
    params={[
      { key: "a", label: "x² weight a", min: 0.1, max: 2, step: 0.1, initial: 1 },
      { key: "b", label: "y² weight b", min: 0.1, max: 2, step: 0.1, initial: 1 },
      { key: "x0", label: "Point x", min: -3, max: 3, step: 0.1, initial: 1 },
      { key: "y0", label: "Point y", min: -3, max: 3, step: 0.1, initial: 1 },
      { key: "theta", label: "Direction theta", min: 0, max: 360, step: 5, initial: 45, decimals: 0, unit: "degrees" },
    ]}
    build={({ a, b, x0, y0, theta }) => {
      const gradientX = 2 * a * x0;
      const gradientY = 2 * b * y0;
      const radians = (theta * Math.PI) / 180;
      const dirX = Math.cos(radians);
      const dirY = Math.sin(radians);
      const directional = gradientX * dirX + gradientY * dirY;
      const maxSlope = Math.hypot(gradientX, gradientY);
      const levelMax = Math.min(a, b) * 16;
      const levels = [0.25, 0.5, 0.75].map((fraction) => levelMax * fraction);
      return {
        xMin: -5,
        xMax: 5,
        yMin: -5,
        yMax: 5,
        xStep: 1,
        yStep: 1,
        xLabel: "x (units)",
        yLabel: "y (units)",
        extra: ({ toX, toY }) => (
          <>
            {levels.map((level) => (
              <ellipse
                key={level}
                cx={toX(0)}
                cy={toY(0)}
                rx={Math.abs(toX(Math.sqrt(level / a)) - toX(0))}
                ry={Math.abs(toY(Math.sqrt(level / b)) - toY(0))}
                fill="none"
                stroke={DIAGRAM_COLORS.b}
                strokeWidth={1}
                strokeOpacity={0.5}
              />
            ))}
            {arrow(toX, toY, x0, y0, x0 + (maxSlope > 0 ? (gradientX / maxSlope) * 2 : 0), y0 + (maxSlope > 0 ? (gradientY / maxSlope) * 2 : 0), DIAGRAM_COLORS.a)}
            {arrow(toX, toY, x0, y0, x0 + dirX * 2, y0 + dirY * 2, DIAGRAM_COLORS.c)}
            <circle cx={toX(x0)} cy={toY(y0)} r={5} fill={DIAGRAM_COLORS.c} />
          </>
        ),
        plotTitle: "Level curves, gradient and chosen direction",
        caption: "Green ellipses are level curves of equal value. Blue is the gradient, the steepest uphill direction. Purple is your chosen direction.",
        plotLabel: `The surface with weights ${formatNumber(a, 1)} and ${formatNumber(b, 1)} at point ${formatNumber(x0, 1)}, ${formatNumber(y0, 1)}. The gradient is ${formatNumber(gradientX, 2)}, ${formatNumber(gradientY, 2)} and the directional derivative is ${formatNumber(directional, 2)}.`,
        rows: [
          { label: "Gradient x", value: formatNumber(gradientX, 2) },
          { label: "Gradient y", value: formatNumber(gradientY, 2) },
          { label: "Gradient magnitude", value: formatNumber(maxSlope, 2) },
          { label: "Direction theta", value: `${formatNumber(theta, 0)} degrees` },
          { label: "Directional slope", value: formatNumber(directional, 2) },
        ],
        steps: (
          <>
            <p className="break-words">
              gradient = (2 a x, 2 b y) = ({formatNumber(gradientX, 2)}, {formatNumber(gradientY, 2)})
            </p>
            <p className="break-words">
              Unit direction = (cos theta, sin theta) = ({formatNumber(dirX, 2)}, {formatNumber(dirY, 2)})
            </p>
            <p className="break-words">
              Directional slope = gradient dot direction = {formatNumber(directional, 2)}
            </p>
            <p className="break-words">
              The slope is largest when the direction matches the gradient, and zero when it is perpendicular.
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="The gradient stacks the two partial derivatives into one arrow that points uphill. Its length is the steepest slope at that point."
        example={
          <>
            <p>
              At a = 1, b = 1 and the point (1, 1), the gradient is (2, 2)
              with length about 2.83. That is the steepest slope available.
            </p>
            <p>
              In the direction 45 degrees the unit vector is (0.71, 0.71), so
              the directional derivative is 2.83. Turn to 90 degrees and it
              drops to 2, the y component alone.
            </p>
          </>
        }
        formula="D_{\mathbf u} f = \nabla f \cdot \mathbf u \qquad \nabla f = (2ax, 2by)"
        tryThis={[
          "Set theta to 0 degrees with point (1, 1). The directional slope equals the gradient x value, 2.",
          "Set theta to 45 degrees. The direction matches the gradient, so the directional slope reaches the steepest value 2.83.",
          "Set theta to 135 degrees. The direction is perpendicular to the gradient, so the directional slope falls to 0 while the gradient magnitude stays 2.83.",
        ]}
      />
    }
  />
);
