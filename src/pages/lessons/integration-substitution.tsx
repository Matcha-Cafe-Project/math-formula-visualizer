import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const IntegrationSubstitution = () => (
  <CurveLesson
    title="Integration by substitution"
    intro="Substitution rewrites an integral in a simpler variable. Change the curve and the upper limit and watch the shaded area match the rewritten integral."
    level="grade-12"
    strand="calculus"
    params={[
      { key: "a", label: "Shift a", min: 0, max: 5, step: 0.1, initial: 1 },
      { key: "t", label: "Upper limit t", min: 0, max: 4, step: 0.1, initial: 2 },
    ]}
    build={({ a, t }) => {
      const f = (x: number) => 2 * x * (x * x + a);
      const antiderivative = (x: number) => (x * x + a) ** 2 / 2;
      const area = antiderivative(t) - antiderivative(0);
      return {
        xMin: -1,
        xMax: 5,
        xStep: 1,
        xLabel: "x",
        yLabel: "2x (x² + a)",
        curves: [{ fn: f, color: DIAGRAM_COLORS.a }],
        shades: [{ fn: f, from: 0, to: t, color: DIAGRAM_COLORS.c, opacity: 0.25 }],
        markers: [
          { x: 0, y: f(0) },
          { x: t, y: f(t) },
        ],
        plotTitle: "The area under 2x (x² + a)",
        caption: "Blue is the curve 2x (x² + a). Purple shades the area from 0 to t. With u = x² + a the area becomes the integral of u du from a to t² + a.",
        plotLabel: `The curve 2x times x squared plus ${formatNumber(a, 1)}, with the area from 0 to ${formatNumber(t, 1)} shaded. The new limits are ${formatNumber(a, 2)} and ${formatNumber(t * t + a, 2)}, and the area is ${formatNumber(area, 2)}.`,
        rows: [
          { label: "Shift a", value: formatNumber(a, 1) },
          { label: "Upper limit t", value: formatNumber(t, 1) },
          { label: "u at start", value: formatNumber(a, 2) },
          { label: "u at end", value: formatNumber(t * t + a, 2) },
          { label: "Area", value: formatNumber(area, 2) },
        ],
        steps: (
          <>
            <p className="break-words">Let u = x² + a, so du = 2x dx.</p>
            <p className="break-words">
              The integrand 2x (x² + a) dx becomes u du.
            </p>
            <p className="break-words">
              Area = (x² + a)² / 2 from 0 to {formatNumber(t, 1)}
            </p>
            <p className="break-words">
              = {formatNumber((t * t + a) ** 2 / 2, 2)} - {formatNumber(a * a / 2, 2)} = {formatNumber(area, 2)}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="Substitution undoes the chain rule. Pick a new variable u, rewrite the integrand and change the two limits to match."
        example={
          <>
            <p>
              Take a = 1 and t = 2. The new variable is u = x² + 1, so du = 2x
              dx and the limits move from 0 and 2 to 1 and 5.
            </p>
            <p>
              The integral becomes the integral of u du from 1 to 5. That is
              u² / 2 from 1 to 5, which equals 12.50 - 0.50 = 12.00.
            </p>
          </>
        }
        formula="\int_{a}^{b} f(g(x))\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du"
        tryThis={[
          "Set the shift a to 0 and t to 2. Then u = x² and the area is 8.00.",
          "Set the upper limit t to 0. Both limits of u equal a, so the area is zero.",
          "Set a to 3 and t to 4. The upper limit of u becomes 19 and the area grows to 176.00.",
        ]}
      />
    }
  />
);
