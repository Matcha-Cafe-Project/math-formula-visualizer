import { CurveLesson } from "../../components/curve-lesson.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const IndexLaws = () => (
  <CurveLesson
    title="Index laws"
    intro="Powers of the same base combine by adding, subtracting or multiplying their exponents. Change the base and two exponents and watch the values agree."
    level="grade-10"
    strand="algebra"
    params={[
      { key: "b", label: "Base b", min: 2, max: 5, step: 1, initial: 2, decimals: 0 },
      { key: "m", label: "Exponent m", min: 0, max: 4, step: 1, initial: 3, decimals: 0 },
      { key: "n", label: "Exponent n", min: 0, max: 4, step: 1, initial: 2, decimals: 0 },
    ]}
    build={({ b, m, n }) => {
      const powerM = b ** m;
      const powerN = b ** n;
      const product = b ** (m + n);
      const quotient = b ** (m - n);
      const power = b ** (m * n);
      return {
        xMin: -1,
        xMax: 6,
        xStep: 1,
        curves: [
          { fn: (x) => b ** x, color: DIAGRAM_COLORS.a },
          { fn: () => powerM, color: DIAGRAM_COLORS.b, dashed: true, from: -1, to: 6 },
        ],
        markers: [
          { x: m, y: powerM, color: DIAGRAM_COLORS.c },
          { x: n, y: powerN, color: DIAGRAM_COLORS.b },
          { x: m + n, y: product, color: DIAGRAM_COLORS.a },
        ],
        plotTitle: `The curve y = ${formatNumber(b, 0)} to the x`,
        caption: "Blue is the exponential curve. Purple marks m, green marks n, and blue marks m + n, where the product sits.",
        plotLabel: `The curve y equals ${formatNumber(b, 0)} to the x, with points at exponents ${formatNumber(m, 0)}, ${formatNumber(n, 0)} and ${formatNumber(m + n, 0)}.`,
        rows: [
          { label: `${formatNumber(b, 0)}^m`, value: formatNumber(powerM, 2) },
          { label: `${formatNumber(b, 0)}^n`, value: formatNumber(powerN, 2) },
          { label: "Product", value: formatNumber(product, 2) },
          { label: "Quotient", value: formatNumber(quotient, 2) },
          { label: "Power of a power", value: formatNumber(power, 2) },
        ],
        steps: (
          <>
            <p className="break-words">
              b^m x b^n = b^(m + n): {formatNumber(powerM, 2)} x {formatNumber(powerN, 2)} = {formatNumber(product, 2)}
            </p>
            <p className="break-words">
              b^m / b^n = b^(m - n): {formatNumber(powerM, 2)} / {formatNumber(powerN, 2)} = {formatNumber(quotient, 2)}
            </p>
            <p className="break-words">
              (b^m)^n = b^(m x n): {formatNumber(powerM, 2)} to the {formatNumber(n, 0)} = {formatNumber(power, 2)}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          An exponent counts how many copies of the base are multiplied. Adding
          exponents joins two groups of copies. Subtracting exponents cancels
          copies in a division.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          Index laws keep large and small numbers compact. Scientific notation,
          compound interest and computer storage sizes all rely on them.
        </p>
      </>
    }
  />
);
