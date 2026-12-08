import { CurveLesson } from "../../components/curve-lesson.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const IntegrationSubstitution = () => (
  <CurveLesson
    title="Integration by substitution"
    intro="Substitution rewrites an integral in a simpler variable. Change the curve and the upper limit and watch the shaded area match the rewritten integral."
    level="grade-12"
    strand="calculus"
    params={[
      { key: "a", label: "Shift a", min: 0, max: 5, step: 0.1, initial: 1 },
      { key: "t", label: "Upper limit t", min: 0, max: 4, step: 0.1, initial: 2 },
    ]}
    build={({ a, t }) => {
      const f = (x: number) => 2 * x * (x * x + a);
      const antiderivative = (x: number) => (x * x + a) ** 2 / 2;
      const area = antiderivative(t) - antiderivative(0);
      return {
        xMin: -1,
        xMax: 5,
        xStep: 1,
        curves: [{ fn: f, color: DIAGRAM_COLORS.a }],
        shades: [{ fn: f, from: 0, to: t, color: DIAGRAM_COLORS.c, opacity: 0.25 }],
        markers: [
          { x: 0, y: f(0) },
          { x: t, y: f(t) },
        ],
        plotTitle: "The area under 2x (x² + a)",
        caption: "Blue is the curve. Purple shades the area from 0 to t, which substitution turns into a simpler integral.",
        plotLabel: `The curve 2x times x squared plus ${formatNumber(a, 1)}, with the area from 0 to ${formatNumber(t, 1)} shaded. The area is ${formatNumber(area, 2)}.`,
        rows: [
          { label: "Shift a", value: formatNumber(a, 1) },
          { label: "Upper limit t", value: formatNumber(t, 1) },
          { label: "u at start", value: formatNumber(a, 2) },
          { label: "u at end", value: formatNumber(t * t + a, 2) },
          { label: "Area", value: formatNumber(area, 2) },
        ],
        steps: (
          <>
            <p className="break-words">Let u = x² + a, so du = 2x dx.</p>
            <p className="break-words">
              The integral of 2x (x² + a) dx becomes the integral of u du.
            </p>
            <p className="break-words">
              Area = [(x² + a)² / 2] from 0 to {formatNumber(t, 1)}
            </p>
            <p className="break-words">
              = {formatNumber((t * t + a) ** 2 / 2, 2)} - {formatNumber(a * a / 2, 2)} = {formatNumber(area, 2)}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          Substitution undoes the chain rule. You choose a new variable u, find
          du, and rewrite the whole integral in terms of u. The bounds change
          with the variable.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          It turns awkward products into powers and simpler functions. Integrals
          of motion, charge and growth often need it.
        </p>
      </>
    }
  />
);
