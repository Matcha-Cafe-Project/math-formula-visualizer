import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const QuadraticFormula = () => (
  <CurveLesson
    title="Quadratic formula and discriminant"
    intro="The quadratic formula finds where a parabola crosses the x axis. Change a, b and c and watch the roots, the discriminant and the vertex respond."
    level="grade-11"
    strand="algebra"
    params={[
      { key: "a", label: "Coefficient a", min: -3, max: 3, step: 0.1, initial: 1 },
      { key: "b", label: "Coefficient b", min: -10, max: 10, step: 0.1, initial: -2 },
      { key: "c", label: "Constant c", min: -10, max: 10, step: 0.1, initial: -3 },
    ]}
    build={({ a, b, c }) => {
      const flat = Math.abs(a) < 1e-6;
      const discriminant = b * b - 4 * a * c;
      const real = !flat && discriminant >= 0;
      const root1 = real ? (-b + Math.sqrt(discriminant)) / (2 * a) : null;
      const root2 = real ? (-b - Math.sqrt(discriminant)) / (2 * a) : null;
      const vertexX = flat ? 0 : -b / (2 * a);
      const vertexY = flat ? c : a * vertexX ** 2 + b * vertexX + c;
      const rootText = (root: number | null) =>
        flat ? "not a quadratic" : root === null ? "no real root" : formatNumber(root, 2);
      return {
        xMin: -10,
        xMax: 10,
        xStep: 2,
        xLabel: "x",
        yLabel: "y",
        curves: [{ fn: (x) => a * x * x + b * x + c, color: DIAGRAM_COLORS.a }],
        markers: [
          { x: vertexX, y: vertexY },
          ...(root1 === null ? [] : [{ x: root1, y: 0, color: DIAGRAM_COLORS.b }]),
          ...(root2 === null ? [] : [{ x: root2, y: 0, color: DIAGRAM_COLORS.b }]),
        ],
        plotTitle: "The parabola y = a x² + b x + c",
        caption: "Blue is the parabola. Purple is the vertex. Green dots mark the real roots where the curve meets the x axis.",
        plotLabel: `The parabola with coefficients ${formatNumber(a, 1)}, ${formatNumber(b, 1)} and ${formatNumber(c, 1)}. The discriminant is ${formatNumber(discriminant, 2)}.`,
        rows: [
          { label: "Discriminant", value: formatNumber(discriminant, 2) },
          { label: "Root 1", value: rootText(root1) },
          { label: "Root 2", value: rootText(root2) },
          { label: "Vertex", value: `(${formatNumber(vertexX, 2)}, ${formatNumber(vertexY, 2)})` },
        ],
        steps: (
          <>
            <p className="break-words">
              discriminant = b² - 4 a c = ({formatNumber(b, 1)})² - 4({formatNumber(a, 1)})({formatNumber(c, 1)}) = {formatNumber(discriminant, 2)}
            </p>
            <p className="break-words">
              x = (-b ± sqrt(discriminant)) / (2a)
            </p>
            <p className="break-words">
              {flat
                ? "a is zero, so this is a straight line, not a quadratic."
                : real
                  ? `x = (${formatNumber(-b, 1)} ± ${formatNumber(Math.sqrt(discriminant), 2)}) / ${formatNumber(2 * a, 2)}`
                  : "The discriminant is negative, so the roots are complex and the curve misses the x axis."}
            </p>
          </>
        ),
        warning: flat ? "a is near zero, so the equation is linear and the formula does not apply." : null,
      };
    }}
    explanation={
      <LessonExplanation
        intro="The quadratic formula finds the x values where a x² + b x + c equals zero. The discriminant b² - 4ac shows how many real roots exist."
        example={
          <>
            <p>
              Take a = 1, b = -2 and c = -3. The discriminant is (-2)² - 4(1)(-3)
              = 4 + 12 = 16.
            </p>
            <p>
              The roots are (2 ± 4) / 2, so x = 3 and x = -1. The vertex sits at
              x = 1, where y = -4.
            </p>
          </>
        }
        formula="x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} \qquad \Delta = b^2 - 4ac"
        tryThis={[
          "Set c to 4 with a = 1 and b = -2. The discriminant becomes -12, so the parabola misses the x axis and both roots turn complex.",
          "Set b to -2 and c to 1 with a = 1. The discriminant is 0, so the two roots merge at x = 1.",
          "Set a to 0 with b = 2 and c = -4. The formula stops applying and the graph becomes the straight line y = 2x - 4.",
        ]}
      />
    }
  />
);
