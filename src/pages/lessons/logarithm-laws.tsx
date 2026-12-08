import { CurveLesson } from "../../components/curve-lesson.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const LogarithmLaws = () => (
  <CurveLesson
    title="Logarithm laws"
    intro="A logarithm answers what exponent gives a number. The laws turn products into sums and powers into multipliers. Change the base and two inputs to check them live."
    level="grade-11"
    strand="logarithms"
    params={[
      { key: "b", label: "Base b", min: 2, max: 10, step: 1, initial: 2, decimals: 0 },
      { key: "x", label: "First number x", min: 0.2, max: 5, step: 0.1, initial: 4 },
      { key: "y", label: "Second number y", min: 0.2, max: 5, step: 0.1, initial: 2 },
    ]}
    build={({ b, x, y }) => {
      const logX = Math.log(x) / Math.log(b);
      const logY = Math.log(y) / Math.log(b);
      const product = Math.log(x * y) / Math.log(b);
      const quotient = Math.log(x / y) / Math.log(b);
      const power = y * logX;
      return {
        xMin: 0.1,
        xMax: Math.max(10, x * y + 1),
        xStep: 2,
        curves: [{ fn: (value) => Math.log(value) / Math.log(b), color: DIAGRAM_COLORS.a }],
        markers: [
          { x, y: logX },
          { x: y, y: logY, color: DIAGRAM_COLORS.b },
          { x: x * y, y: product, color: DIAGRAM_COLORS.a },
        ],
        plotTitle: `The curve y = log base ${formatNumber(b, 0)} of x`,
        caption: "Blue is the logarithm curve. Purple and green mark the two inputs, and blue marks their product.",
        plotLabel: `The logarithm curve with base ${formatNumber(b, 0)}. The logarithm of ${formatNumber(x, 1)} is ${formatNumber(logX, 2)} and of ${formatNumber(y, 1)} is ${formatNumber(logY, 2)}.`,
        rows: [
          { label: "log x", value: formatNumber(logX, 2) },
          { label: "log y", value: formatNumber(logY, 2) },
          { label: "log(x y)", value: formatNumber(product, 2) },
          { label: "log(x / y)", value: formatNumber(quotient, 2) },
          { label: "y log x", value: formatNumber(power, 2) },
        ],
        steps: (
          <>
            <p className="break-words">
              log(x y) = log x + log y = {formatNumber(logX, 2)} + {formatNumber(logY, 2)} = {formatNumber(product, 2)}
            </p>
            <p className="break-words">
              log(x / y) = log x - log y = {formatNumber(logX, 2)} - {formatNumber(logY, 2)} = {formatNumber(quotient, 2)}
            </p>
            <p className="break-words">
              log(x^y) = y log x = {formatNumber(y, 1)} x {formatNumber(logX, 2)} = {formatNumber(power, 2)}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          A logarithm is the inverse of an exponential. Log base 2 of 8 is 3
          because 2 cubed is 8. The base sets which exponential you are undoing.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          Logarithms compress wide ranges into small ones. They appear on
          decibel scales, earthquake magnitudes and company growth charts.
        </p>
      </>
    }
  />
);
