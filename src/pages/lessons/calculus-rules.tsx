import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const CalculusRules = () => (
  <CurveLesson
    title="Product, quotient and chain rules"
    intro="A product of two changing factors needs the product rule. A function inside another needs the chain rule. Change the curve and watch its derivative follow."
    level="grade-12"
    strand="calculus"
    params={[
      { key: "a", label: "Scale a", min: -2, max: 2, step: 0.1, initial: 1 },
      { key: "b", label: "Decay b", min: -1, max: 2, step: 0.1, initial: 1 },
    ]}
    build={({ a, b }) => {
      const xMin = -2;
      const xMax = 6;
      const f = (x: number) => a * x * x * Math.exp(-b * x);
      const derivative = (x: number) =>
        a * Math.exp(-b * x) * (2 * x - b * x * x);
      const candidates = b === 0 ? [0] : [0, 2 / b];
      const critical = candidates.filter(
        (x) => Number.isFinite(x) && x >= xMin && x <= xMax,
      );
      return {
        xMin,
        xMax,
        xStep: 2,
        xLabel: "x",
        yLabel: "y",
        curves: [
          { fn: f, color: DIAGRAM_COLORS.a },
          { fn: derivative, color: DIAGRAM_COLORS.b, dashed: true, width: 2 },
        ],
        markers: critical.map((x) => ({ x, y: f(x) })),
        plotTitle: "The function and its derivative",
        caption: "Blue is the function. Green dashed is its derivative. Purple dots mark where the derivative is zero.",
        plotLabel: `The function with scale ${formatNumber(a, 1)} and decay ${formatNumber(b, 1)} and its derivative.`,
        rows: [
          { label: "Scale a", value: formatNumber(a, 1) },
          { label: "Decay b", value: formatNumber(b, 1) },
          { label: "f(1)", value: formatNumber(f(1), 2) },
          { label: "f'(1)", value: formatNumber(derivative(1), 2) },
          { label: "Critical points", value: critical.map((x) => formatNumber(x, 2)).join(", ") },
        ],
        steps: (
          <>
            <p className="break-words">f(x) = a x² e raised to -b x</p>
            <p className="break-words">
              Product rule with u = a x² and v = e raised to -b x: f' = u' v + u v'
            </p>
            <p className="break-words">
              f'(x) = a e raised to -b x times (2x - b x²)
            </p>
            <p className="break-words">
              At x = 1, f = {formatNumber(f(1), 2)} and f' = {formatNumber(derivative(1), 2)}.
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="The product rule differentiates a product of two factors. The chain rule multiplies the outer slope by the inner slope."
        example={
          <>
            <p>
              Take a = 1 and b = 1, so f(x) = x² e raised to -x. The derivative
              is e raised to -x times (2x - x²).
            </p>
            <p>
              The derivative is zero at x = 0 and x = 2. At x = 1 the function
              and its derivative both equal about 0.37, and the derivative is
              positive between 0 and 2.
            </p>
          </>
        }
        formula="f'(x) = a e^{-bx}\left(2x - b x^{2}\right)"
        tryThis={[
          "Set b to 0. The derivative becomes 2a x, so the only critical point is x = 0 and the exponential decay disappears.",
          "Set b to -1. The second critical point moves to x = -2 and the curve grows quickly toward the right edge.",
          "Set a to 0. The function and its derivative both flatten to zero, and the critical points stay at their x values but the markers sit on the axis.",
        ]}
      />
    }
  />
);
