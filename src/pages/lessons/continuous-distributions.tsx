import { CurveLesson } from "../../components/curve-lesson.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const ContinuousDistributions = () => (
  <CurveLesson
    title="Continuous probability densities"
    intro="A continuous distribution spreads probability over a range, and area under the curve gives probability. Change the rate and the value and watch the tail area."
    level="uni-2"
    strand="statistics"
    params={[
      { key: "lambda", label: "Rate lambda", min: 0.2, max: 3, step: 0.1, initial: 1 },
      { key: "x", label: "Value x", min: 0, max: 6, step: 0.1, initial: 2 },
    ]}
    build={({ lambda, x }) => {
      const pdf = (value: number) => lambda * Math.exp(-lambda * value);
      const above = Math.exp(-lambda * x);
      const below = 1 - above;
      return {
        xMin: 0,
        xMax: 6,
        yMin: 0,
        yMax: lambda * 1.15,
        xStep: 1,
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
          { label: "Mean 1 / lambda", value: formatNumber(1 / lambda, 2) },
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
              The mean waiting time is 1 / lambda = {formatNumber(1 / lambda, 2)}.
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          A density curve is not a probability by itself. Probability is the
          area under the curve over an interval. The total area under a valid
          density is 1.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          The exponential model describes waiting times between random events,
          such as calls arriving or parts failing. A larger rate means shorter
          waits.
        </p>
      </>
    }
  />
);
