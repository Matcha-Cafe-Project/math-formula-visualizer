import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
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
      const xMin = Math.min(0.1, x * y * 0.9);
      const xMax = Math.max(10, x * y + 1);
      return {
        xMin,
        xMax,
        xStep: 2,
        xLabel: "Number x",
        yLabel: "Logarithm log_b(x)",
        curves: [{ fn: (value) => Math.log(value) / Math.log(b), color: DIAGRAM_COLORS.a }],
        markers: [
          { x, y: logX },
          { x: y, y: logY, color: DIAGRAM_COLORS.b },
          { x: x * y, y: product, color: DIAGRAM_COLORS.a },
        ],
        plotTitle: `The curve y = log base ${formatNumber(b, 0)} of x`,
        caption:
          "Blue is the logarithm curve. Purple marks the first input x, green marks the second input y, and blue marks their product x y.",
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
      <LessonExplanation
        intro="A logarithm asks what exponent gives a chosen number, so the base sets which exponential you undo. The laws turn a product into a sum, a quotient into a difference, and a power into a multiplier."
        example={
          <>
            <p>
              With base 2, x = 4 and y = 2, the logarithms are log base 2 of 4
              = 2 and log base 2 of 2 = 1.
            </p>
            <p>
              The product law gives log base 2 of 8 = 3 = 2 + 1, and the power
              law gives log base 2 of 4² = log base 2 of 16 = 4 = 2 x 2.
            </p>
          </>
        }
        formula="\log_b(xy) = \log_b x + \log_b y \qquad \log_b\!\left(\frac{x}{y}\right) = \log_b x - \log_b y \qquad \log_b(x^y) = y \log_b x"
        tryThis={[
          "Set x to 8 and y to 4 with the base at 2. The purple marker sits at (8, 3) and the blue product marker at (32, 5), since 3 + 2 = 5.",
          "Set x to 0.5 and y to 4 with the base at 2. The quotient row becomes -3, because log base 2 of 0.125 is -3.",
          "Set the base to 10 with x and y at 2. The product row reads 0.60, the sum of the two 0.30 rows.",
        ]}
      />
    }
  />
);
