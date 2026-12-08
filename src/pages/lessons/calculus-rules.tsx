import { CurveLesson } from "../../components/curve-lesson.tsx";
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
      const f = (x: number) => a * x * x * Math.exp(-b * x);
      const derivative = (x: number) =>
        a * Math.exp(-b * x) * (2 * x - b * x * x);
      const critical = b === 0 ? [0] : [0, 2 / b];
      return {
        xMin: -2,
        xMax: 6,
        xStep: 2,
        curves: [
          { fn: f, color: DIAGRAM_COLORS.a },
          { fn: derivative, color: DIAGRAM_COLORS.b, dashed: true, width: 2 },
        ],
        markers: critical.map((x) => ({ x, y: f(x) })),
        plotTitle: "The function and its derivative",
        caption: "Blue is f(x) = a x² e^(-b x). Green dashed is its derivative. Purple dots mark where the derivative is zero.",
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
            <p className="break-words">f(x) = a x² e^(-b x)</p>
            <p className="break-words">
              Product rule with u = a x² and v = e^(-b x): f' = u' v + u v'
            </p>
            <p className="break-words">
              f'(x) = a e^(-b x) (2x - b x²)
            </p>
            <p className="break-words">
              At x = 1, f = {formatNumber(f(1), 2)} and f' = {formatNumber(derivative(1), 2)}.
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          The product rule says the change in a product comes from each factor
          changing in turn. The chain rule multiplies the outer slope by the
          inner slope.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          These rules let you differentiate realistic models built from several
          parts, such as a growing population limited by a declining resource.
        </p>
      </>
    }
  />
);
