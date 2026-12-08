import { CurveLesson } from "../../components/curve-lesson.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const TaylorSeries = () => (
  <CurveLesson
    title="Taylor series approximation"
    intro="A Taylor series builds a polynomial from a function's derivatives at one point. Add terms and watch the polynomial hug the curve over a wider range."
    level="uni-1"
    strand="sequences"
    params={[
      { key: "n", label: "Terms n", min: 0, max: 10, step: 1, initial: 3, decimals: 0 },
      { key: "c", label: "Centre c", min: -1, max: 1, step: 0.1, initial: 0 },
    ]}
    build={({ n, c }) => {
      const order = Math.round(n);
      const factorial = (value: number) => {
        let result = 1;
        for (let index = 2; index <= value; index += 1) result *= index;
        return result;
      };
      const approx = (x: number) => {
        let total = 0;
        for (let k = 0; k <= order; k += 1) {
          total += Math.exp(c) * (x - c) ** k / factorial(k);
        }
        return total;
      };
      const exact = (x: number) => Math.exp(x);
      const atOne = approx(1);
      const exactOne = exact(1);
      return {
        xMin: -3,
        xMax: 3,
        xStep: 1,
        curves: [
          { fn: exact, color: DIAGRAM_COLORS.b, dashed: true, width: 2 },
          { fn: approx, color: DIAGRAM_COLORS.a },
        ],
        markers: [{ x: c, y: exact(c) }],
        plotTitle: "e to the x and its Taylor polynomial",
        caption: "Green dashed is the exact curve. Blue is the polynomial built from n terms. Purple marks the centre where the two match.",
        plotLabel: `The curve e to the x and a Taylor polynomial with ${order + 1} terms centred at ${formatNumber(c, 1)}. At x equals 1 the polynomial gives ${formatNumber(atOne, 2)}.`,
        rows: [
          { label: "Terms", value: formatNumber(order + 1, 0) },
          { label: "Centre c", value: formatNumber(c, 1) },
          { label: "Polynomial at 1", value: formatNumber(atOne, 2) },
          { label: "Exact at 1", value: formatNumber(exactOne, 2) },
          { label: "Error at 1", value: formatNumber(Math.abs(atOne - exactOne), 2) },
        ],
        steps: (
          <>
            <p className="break-words">
              e^x ≈ sum from k = 0 to {order} of e^{formatNumber(c, 1)} (x - {formatNumber(c, 1)})^k / k!
            </p>
            <p className="break-words">
              At x = 1 the polynomial gives {formatNumber(atOne, 2)} and the exact value is {formatNumber(exactOne, 2)}.
            </p>
            <p className="break-words">
              Adding terms makes the error smaller near the centre. Far away it grows again.
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          A Taylor polynomial matches the value, slope and higher derivatives of
          a function at one point. More terms match more derivatives, so the
          fit lasts further from the centre.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          Calculators and computers use these polynomials to evaluate sine,
          cosine and exponentials. Engineers use short series to simplify hard
          formulas.
        </p>
      </>
    }
  />
);
