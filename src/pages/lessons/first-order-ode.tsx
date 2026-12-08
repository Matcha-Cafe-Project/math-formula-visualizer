import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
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
      const initialSlope = k * y0 + c;
      return {
        xMin: 0,
        xMax: 6,
        xStep: 1,
        xLabel: "Time t (s)",
        yLabel: "y(t)",
        curves: [{ fn: solution, color: DIAGRAM_COLORS.a }],
        segments:
          equilibrium === null
            ? []
            : [{ x1: 0, y1: equilibrium, x2: 6, y2: equilibrium, color: DIAGRAM_COLORS.b, dashed: true, width: 1.5 }],
        markers: [{ x: t, y: solution(t) }],
        plotTitle: "The solution curve y(t)",
        caption: "Blue is the solution from the starting value. Green dashed is the steady state the curve moves toward or away from. Purple marks the chosen time.",
        plotLabel: `The solution of dy by dt equals ${formatNumber(k, 1)} y plus ${formatNumber(c, 1)}, starting at ${formatNumber(y0, 1)}. At time ${formatNumber(t, 1)} the value is ${formatNumber(solution(t), 2)}.`,
        rows: [
          { label: "Rate k", value: formatNumber(k, 1) },
          { label: "Input c", value: formatNumber(c, 1) },
          { label: "Start y0", value: formatNumber(y0, 1) },
          { label: "Steady state", value: equilibrium === null ? "none" : formatNumber(equilibrium, 2) },
          { label: "Value at t", value: formatNumber(solution(t), 2) },
          { label: "Initial slope", value: formatNumber(initialSlope, 2) },
        ],
        steps: (
          <>
            <p className="break-words">dy/dt = k y + c</p>
            <p className="break-words">
              {flat
                ? "With k equal to zero the solution is a straight line, y = y0 + c t."
                : "The solution is y = (y0 + c / k) exp(k t) - c / k."}
            </p>
            <p className="break-words">
              {flat
                ? `y(${formatNumber(t, 1)}) = ${formatNumber(y0, 1)} + ${formatNumber(c, 1)} x ${formatNumber(t, 1)} = ${formatNumber(solution(t), 2)}`
                : `Steady state = -c / k = ${formatNumber(equilibrium ?? 0, 2)}`}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="A first-order equation sets the slope of the solution from its current value. The curve follows that slope from the starting point."
        example={
          <>
            <p>
              Solve dy/dt = 0.4y + 1 from y(0) = 2. The steady state is
              -c / k = -2.5, and the solution is y = 4.5 exp(0.4t) - 2.5.
            </p>
            <p>
              At t = 3 the value is 4.5 exp(1.2) - 2.5, which is about 12.44.
              The positive rate pushes the curve away from the steady state.
            </p>
          </>
        }
        formula="\frac{dy}{dt} = k y + c \qquad y = \left(y_0 + \frac{c}{k}\right)e^{kt} - \frac{c}{k}"
        tryThis={[
          "Set k to -0.4 with c = 1 and start 2. The steady state is 2.5 and the curve now eases up toward it instead of running away.",
          "Set k to 0. The curve becomes the straight line y = y0 + c t and the steady state row reads none.",
          "Set k to 1, c to -2 and the start to 2. The start equals the steady state, so the curve stays flat at 2.",
        ]}
      />
    }
  />
);
