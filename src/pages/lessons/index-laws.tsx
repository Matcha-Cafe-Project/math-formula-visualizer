import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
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
      const xMax = Math.max(6, m + n + 1);
      const curveMax = b ** xMax;
      const markerMax = Math.max(powerM, powerN, product);
      const cap = Math.min(Math.max(curveMax, markerMax, 10), 5000);
      return {
        xMin: -1,
        xMax,
        yMin: -1,
        yMax: cap * 1.1,
        xStep: 1,
        xLabel: "Exponent x",
        yLabel: "Value b^x",
        curves: [
          { fn: (x) => b ** x, color: DIAGRAM_COLORS.a },
          { fn: () => powerM, color: DIAGRAM_COLORS.b, dashed: true, from: -1, to: xMax },
        ],
        markers: [
          { x: m, y: powerM, color: DIAGRAM_COLORS.c },
          { x: n, y: powerN, color: DIAGRAM_COLORS.b },
          { x: m + n, y: product, color: DIAGRAM_COLORS.a },
        ],
        plotTitle: `The curve y = ${formatNumber(b, 0)}^x`,
        caption:
          "Blue is the exponential curve y = b^x and the green dashed line sits at height b^m. Purple marks m, green marks n, and blue marks m + n, where the product sits.",
        plotLabel: `The curve y equals ${formatNumber(b, 0)} to the x, with points at exponents ${formatNumber(m, 0)}, ${formatNumber(n, 0)} and ${formatNumber(m + n, 0)}.`,
        rows: [
          { label: `${formatNumber(b, 0)}^m`, value: formatNumber(powerM, 2) },
          { label: `${formatNumber(b, 0)}^n`, value: formatNumber(powerN, 2) },
          { label: "Product", value: formatNumber(product, 2) },
          { label: "Quotient", value: formatNumber(quotient, 2) },
          { label: "Power of a power", value: formatNumber(power, 2) },
          { label: "Exponent m + n", value: formatNumber(m + n, 0) },
          { label: "Exponent m - n", value: formatNumber(m - n, 0) },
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
        warning:
          Math.max(curveMax, markerMax) > cap
            ? "The largest value is above the top of the chart at this setting. The working rows show the exact value."
            : undefined,
      };
    }}
    explanation={
      <LessonExplanation
        intro="An exponent counts how many copies of the base you multiply. The index laws come from joining, cancelling or repeating those copies."
        example={
          <>
            <p>
              With base 2, m = 3 and n = 2, the two powers are 2³ = 8 and
              2² = 4.
            </p>
            <p>
              Multiplying gives 8 x 4 = 32 = 2⁵, and raising 2³ to the power
              2 gives 8² = 64 = 2⁶.
            </p>
          </>
        }
        formula="b^m \times b^n = b^{m+n} \qquad \frac{b^m}{b^n} = b^{m-n} \qquad (b^m)^n = b^{mn}"
        tryThis={[
          "Set the base to 3, m to 2 and n to 3. The curve passes through 9 at x = 2 and 27 at x = 3, and the product marker at x = 5 reaches 243.",
          "Set m to 0 with the base at 2 and n at 2. The purple marker drops to y = 1, and the quotient row becomes 2⁻² = 0.25, the reciprocal of 2².",
          "Set n to 0 with the base at 2 and m at 4. The power of a power row becomes 2⁰ = 1, while the product row stays at 16.",
        ]}
      />
    }
  />
);
