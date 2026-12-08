import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const TaylorSeries = () => (
  <CurveLesson
    title="Taylor series approximation"
    intro="A Taylor series builds a polynomial from a function's derivatives at one point. Add terms and watch the polynomial hug the curve over a wider range."
    level="uni-1"
    strand="sequences"
    params={[
      { key: "n", label: "Order n", min: 0, max: 10, step: 1, initial: 3, decimals: 0 },
      { key: "c", label: "Centre c", min: -1, max: 1, step: 0.1, initial: 0 },
    ]}
    build={({ n, c }) => {
      const order = Number.isFinite(n)
        ? Math.max(0, Math.min(10, Math.round(n)))
        : 0;
      const factorial = (value: number) => {
        let result = 1;
        for (let index = 2; index <= value; index += 1) result *= index;
        return result;
      };
      const approx = (x: number) => {
        let total = 0;
        for (let k = 0; k <= order; k += 1) {
          total += (Math.exp(c) * (x - c) ** k) / factorial(k);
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
        xLabel: "x",
        yLabel: "eˣ and polynomial",
        curves: [
          { fn: exact, color: DIAGRAM_COLORS.b, dashed: true, width: 2 },
          { fn: approx, color: DIAGRAM_COLORS.a },
        ],
        markers: [{ x: c, y: exact(c) }],
        plotTitle: "eˣ and its Taylor polynomial",
        caption: `Green dashed is the exact curve eˣ. Blue is the Taylor polynomial with ${order + 1} terms, using terms up to degree ${order}. Purple marks the centre where the two match.`,
        plotLabel: `The curve eˣ and a Taylor polynomial of order ${order} with ${order + 1} terms centred at ${formatNumber(c, 1)}. At x = 1 the polynomial gives ${formatNumber(atOne, 2)} and the exact value is ${formatNumber(exactOne, 2)}.`,
        rows: [
          { label: "Order n", value: formatNumber(order, 0) },
          { label: "Terms shown", value: formatNumber(order + 1, 0) },
          { label: "Centre c", value: formatNumber(c, 1) },
          { label: "Polynomial at 1", value: formatNumber(atOne, 2) },
          { label: "Exact at 1", value: formatNumber(exactOne, 2) },
          { label: "Error at 1", value: formatNumber(Math.abs(atOne - exactOne), 2) },
        ],
        steps: (
          <>
            <p className="break-words">
              The polynomial matches eˣ and its first {order} derivatives at x ={" "}
              {formatNumber(c, 1)}.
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
      <LessonExplanation
        intro="A Taylor polynomial matches a function's value and derivatives at one point. Each extra term uses a higher derivative and divides by a factorial."
        example={
          <>
            <p>
              Take the centre c = 0 and keep terms up to x³ for eˣ. The
              polynomial is 1 + x + x² / 2 + x³ / 6.
            </p>
            <p>
              At x = 1 this gives 2.67 while eˣ is 2.72, an error of 0.05. At x =
              3 the same polynomial gives 13.00 against 20.09, so the fit loses
              accuracy away from the centre.
            </p>
          </>
        }
        formula="f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(c)}{k!}(x-c)^k"
        tryThis={[
          "Set the centre c to 0 and the order to 6. The polynomial follows eˣ closely between x = -1 and x = 1.",
          "Set the centre c to 1. The polynomial and eˣ meet at x = 1, so the error there falls to zero.",
          "Set the order to 0 with c at 0. The polynomial is the flat line y = 1 and the error at x = 1 is 1.72.",
        ]}
      />
    }
  />
);
