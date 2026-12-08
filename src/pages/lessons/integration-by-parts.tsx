import { CurveLesson } from "../../components/curve-lesson.tsx";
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
      const area = (Math.exp(a * t) * (a * t - 1)) / (a * a) + 1 / (a * a);
      return {
        xMin: 0,
        xMax: 3,
        xStep: 0.5,
        curves: [{ fn: f, color: DIAGRAM_COLORS.a }],
        shades: [{ fn: f, from: 0, to: t, color: DIAGRAM_COLORS.c, opacity: 0.24 }],
        markers: [
          { x: 0, y: 0 },
          { x: t, y: f(t) },
        ],
        plotTitle: "The area under x e to the a x",
        caption: "Blue is the curve. Purple shades the area from 0 to t, which integration by parts evaluates.",
        plotLabel: `The curve x times e to the ${formatNumber(a, 1)} x, with the area from 0 to ${formatNumber(t, 1)} shaded. The area is ${formatNumber(area, 2)}.`,
        rows: [
          { label: "Rate a", value: formatNumber(a, 1) },
          { label: "Upper limit t", value: formatNumber(t, 1) },
          { label: "u = x, dv = e^(a x) dx", value: "chosen" },
          { label: "v = e^(a x) / a", value: formatNumber(Math.exp(a * t) / a, 2) },
          { label: "Area", value: formatNumber(area, 2) },
        ],
        steps: (
          <>
            <p className="break-words">Choose u = x and dv = e^(a x) dx.</p>
            <p className="break-words">Then du = dx and v = e^(a x) / a.</p>
            <p className="break-words">
              The integral of u dv equals u v minus the integral of v du.
            </p>
            <p className="break-words">
              Area = e^(a t) (a t - 1) / a² + 1 / a² = {formatNumber(area, 2)}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          Integration by parts is the product rule run backward. You split the
          integrand into a part to differentiate and a part to integrate, then
          swap them for a simpler integral.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          It handles products of polynomials with exponentials, logs and trig
          functions. These appear in signal processing and probability.
        </p>
      </>
    }
  />
);
