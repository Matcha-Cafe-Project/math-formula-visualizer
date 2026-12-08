import { CurveLesson } from "../../components/curve-lesson.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const FirstOrderOde = () => (
  <CurveLesson
    title="First-order differential equations"
    intro="A first-order equation ties a rate of change to the current value. Change the rate, the input and the start and watch the solution curve settle or run away."
    level="uni-2"
    strand="differential-equations"
    params={[
      { key: "k", label: "Rate k", min: -1, max: 1, step: 0.1, initial: 0.4 },
      { key: "c", label: "Input c", min: -2, max: 2, step: 0.1, initial: 1 },
      { key: "y0", label: "Start y0", min: 0, max: 6, step: 0.1, initial: 2 },
      { key: "t", label: "Time t", min: 0, max: 6, step: 0.1, initial: 3 },
    ]}
    build={({ k, c, y0, t }) => {
      const flat = Math.abs(k) < 1e-6;
      const solution = (x: number) =>
        flat ? y0 + c * x : (y0 + c / k) * Math.exp(k * x) - c / k;
      const equilibrium = flat ? null : -c / k;
      return {
        xMin: 0,
        xMax: 6,
        xStep: 1,
        curves: [{ fn: solution, color: DIAGRAM_COLORS.a }],
        segments:
          equilibrium === null
            ? []
            : [{ x1: 0, y1: equilibrium, x2: 6, y2: equilibrium, color: DIAGRAM_COLORS.b, dashed: true, width: 1.5 }],
        markers: [{ x: t, y: solution(t) }],
        plotTitle: "The solution curve y(t)",
        caption: "Blue is the solution from the starting value. Green dashed is the equilibrium the curve moves toward or away from. Purple marks the chosen time.",
        plotLabel: `The solution of dy by dt equals ${formatNumber(k, 1)} y plus ${formatNumber(c, 1)}, starting at ${formatNumber(y0, 1)}. At time ${formatNumber(t, 1)} the value is ${formatNumber(solution(t), 2)}.`,
        rows: [
          { label: "Rate k", value: formatNumber(k, 1) },
          { label: "Input c", value: formatNumber(c, 1) },
          { label: "Start y0", value: formatNumber(y0, 1) },
          { label: "Value at t", value: formatNumber(solution(t), 2) },
          { label: "Equilibrium", value: equilibrium === null ? "none" : formatNumber(equilibrium, 2) },
        ],
        steps: (
          <>
            <p className="break-words">dy/dt = k y + c</p>
            <p className="break-words">
              {flat
                ? "With k equal to zero the solution is a straight line, y = y0 + c t."
                : "The solution is y = (y0 + c / k) e^(k t) - c / k."}
            </p>
            <p className="break-words">
              {flat
                ? `y(${formatNumber(t, 1)}) = ${formatNumber(y0, 1)} + ${formatNumber(c, 1)} x ${formatNumber(t, 1)} = ${formatNumber(solution(t), 2)}`
                : `Equilibrium = -c / k = ${formatNumber(equilibrium ?? 0, 2)}`}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          A first-order equation gives the slope at every point in terms of the
          current value. Starting from one value traces a single solution curve.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          Cooling, charging a capacitor and population with immigration follow
          this form. A negative rate pulls the curve toward equilibrium, and a
          positive rate pushes it away.
        </p>
      </>
    }
  />
);
