import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const IntegrationByParts = () => (
  <CurveLesson
    title="Integration by parts"
    intro="Integration by parts turns an integral of a product into a simpler one. Change the rate and the limit and watch the shaded area match the parts formula."
    level="uni-2"
    strand="calculus"
    params={[
      { key: "a", label: "Rate a", min: 0.1, max: 2, step: 0.1, initial: 1 },
      { key: "t", label: "Upper limit t", min: 0, max: 3, step: 0.1, initial: 2 },
    ]}
    build={({ a, t }) => {
      const f = (x: number) => x * Math.exp(a * x);
      const boundary = (t * Math.exp(a * t)) / a;
      const remainder = (Math.exp(a * t) - 1) / (a * a);
      const area = boundary - remainder;
      return {
        xMin: 0,
        xMax: 3,
        xStep: 0.5,
        xLabel: "x",
        yLabel: "x exp(a x)",
        curves: [{ fn: f, color: DIAGRAM_COLORS.a }],
        shades: [{ fn: f, from: 0, to: t, color: DIAGRAM_COLORS.c, opacity: 0.24 }],
        markers: [
          { x: 0, y: 0 },
          { x: t, y: f(t) },
        ],
        plotTitle: "The area under x exp(a x)",
        caption: "Blue is the curve x exp(a x). Purple shades the area from 0 to t. The boundary term and the remaining integral add up to that area.",
        plotLabel: `The curve x exp(${formatNumber(a, 1)} x), with the area from 0 to ${formatNumber(t, 1)} shaded. The boundary term is ${formatNumber(boundary, 2)}, the remaining integral is ${formatNumber(remainder, 2)}, and the area is ${formatNumber(area, 2)}.`,
        rows: [
          { label: "Rate a", value: formatNumber(a, 1) },
          { label: "Upper limit t", value: formatNumber(t, 1) },
          { label: "Boundary u v at t", value: formatNumber(boundary, 2) },
          { label: "Remaining integral", value: formatNumber(remainder, 2) },
          { label: "Area", value: formatNumber(area, 2) },
        ],
        steps: (
          <>
            <p className="break-words">Choose u = x and dv = exp(a x) dx.</p>
            <p className="break-words">Then du = dx and v = exp(a x) / a.</p>
            <p className="break-words">
              Area = [x exp(a x) / a] from 0 to t minus the integral from 0 to t of exp(a x) / a dx
            </p>
            <p className="break-words">
              = {formatNumber(boundary, 2)} - {formatNumber(remainder, 2)} = {formatNumber(area, 2)}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="Integration by parts is the product rule used backward. It splits an integral of a product into a boundary term minus a simpler integral."
        example={
          <>
            <p>
              Take a = 1 and t = 2, so the integral runs from 0 to 2 of x
              exp(x) dx. Choose u = x and dv = exp(x) dx, so du = dx and v =
              exp(x).
            </p>
            <p>
              The boundary term x exp(x) gives 2 exp(2) = 14.78 at t and 0 at 0.
              The remaining integral is exp(2) - 1 = 6.39, so the area is 14.78 -
              6.39 = 8.39.
            </p>
          </>
        }
        formula="\int u\,dv = uv - \int v\,du"
        tryThis={[
          "Set the rate a to 0.5 and keep t at 2. The curve grows more slowly and the area falls to 4.00.",
          "Set the upper limit t to 0. The shaded area shrinks to zero and both terms vanish.",
          "Set a to 1 and t to 3. The curve reaches 60.26 at the right edge and the area grows to 41.17.",
        ]}
      />
    }
  />
);
