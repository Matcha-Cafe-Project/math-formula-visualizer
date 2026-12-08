import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const ContinuousDistributions = () => (
  <CurveLesson
    title="Continuous probability densities"
    intro="A continuous distribution spreads probability over a range, and area under the curve gives probability. Change the rate and the value and watch the tail area."
    level="uni-2"
    strand="statistics"
    params={[
      { key: "lambda", label: "Rate lambda", min: 0.2, max: 3, step: 0.1, initial: 1, unit: "per unit" },
      { key: "x", label: "Value x", min: 0, max: 6, step: 0.1, initial: 2, unit: "units" },
    ]}
    build={({ lambda, x }) => {
      const pdf = (value: number) => lambda * Math.exp(-lambda * value);
      const above = Math.exp(-lambda * x);
      const below = 1 - above;
      const mean = 1 / lambda;
      const deviation = 1 / lambda;
      return {
        xMin: 0,
        xMax: 6,
        yMin: 0,
        yMax: lambda * 1.15,
        xStep: 1,
        xLabel: "Value x (units)",
        yLabel: "Density f(x)",
        curves: [{ fn: pdf, color: DIAGRAM_COLORS.a }],
        shades: [{ fn: pdf, from: x, to: 6, color: DIAGRAM_COLORS.c, opacity: 0.25 }],
        markers: [{ x, y: pdf(x) }],
        plotTitle: "An exponential density",
        caption: "Blue is the density curve. Purple shades the area above x, which is the probability of a value larger than x.",
        plotLabel: `An exponential density with rate ${formatNumber(lambda, 1)}. At x equals ${formatNumber(x, 1)} the probability of a larger value is ${formatNumber(above, 2)}.`,
        rows: [
          { label: "Rate lambda", value: formatNumber(lambda, 1) },
          { label: "Value x", value: formatNumber(x, 1) },
          { label: "Density at x", value: formatNumber(pdf(x), 2) },
          { label: "P(X > x)", value: formatNumber(above, 2) },
          { label: "P(X < x)", value: formatNumber(below, 2) },
          { label: "Mean 1 / lambda", value: formatNumber(mean, 2) },
          { label: "Standard deviation", value: formatNumber(deviation, 2) },
        ],
        steps: (
          <>
            <p className="break-words">Density f(x) = lambda e^(-lambda x)</p>
            <p className="break-words">
              P(X &gt; x) = e^(-lambda x) = e^(-{formatNumber(lambda, 1)} x {formatNumber(x, 1)}) = {formatNumber(above, 2)}
            </p>
            <p className="break-words">
              P(X &lt; x) = 1 - {formatNumber(above, 2)} = {formatNumber(below, 2)}
            </p>
            <p className="break-words">
              The mean waiting time is 1 / lambda = {formatNumber(mean, 2)}.
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="A density curve is not a probability by itself. Probability is the area under the curve over an interval."
        example={
          <>
            <p>
              With rate 0.5 and x equal to 2, the chance of a larger value is
              e⁻¹ = 0.368. The mean wait is 2 units.
            </p>
            <p>
              With rate 2 and the same x of 2, the chance drops to e⁻⁴ =
              0.018. A larger rate means shorter waits and a steeper curve.
            </p>
          </>
        }
        formula="f(x) = \lambda e^{-\lambda x}, \qquad P(X > x) = e^{-\lambda x}"
        tryThis={[
          "Set x to 0. The shaded tail covers the whole curve, so P(X > x) reads 1.00 and the density equals the rate.",
          "Set the rate to 3 and x to 1. The tail probability falls to 0.05 and the mean wait drops to 0.33.",
          "Set the rate to 0.2 and x to 6. The tail still holds 0.30, which shows how slowly a small rate decays.",
        ]}
      />
    }
  />
);
