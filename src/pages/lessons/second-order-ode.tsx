import { CurveLesson } from "../../components/curve-lesson.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const SecondOrderOde = () => (
  <CurveLesson
    title="Second-order differential equations"
    intro="A second-order equation links a value, its speed and its acceleration. Change the damping and stiffness of a spring and watch it ring, settle or crawl back."
    level="uni-3"
    strand="differential-equations"
    params={[
      { key: "zeta", label: "Damping zeta", min: 0, max: 2, step: 0.05, initial: 0.2, decimals: 2 },
      { key: "omega", label: "Stiffness omega", min: 0.5, max: 3, step: 0.1, initial: 1.5 },
    ]}
    build={({ zeta, omega }) => {
      const solution = (t: number) => {
        if (Math.abs(zeta - 1) < 1e-6) {
          return (1 + omega * t) * Math.exp(-omega * t);
        }
        if (zeta < 1) {
          const damped = omega * Math.sqrt(1 - zeta * zeta);
          return (
            Math.exp(-zeta * omega * t) *
            (Math.cos(damped * t) + ((zeta * omega) / damped) * Math.sin(damped * t))
          );
        }
        const root = omega * Math.sqrt(zeta * zeta - 1);
        const r1 = -zeta * omega + root;
        const r2 = -zeta * omega - root;
        const c1 = r2 / (r2 - r1);
        const c2 = r1 / (r1 - r2);
        return c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t);
      };
      const dampedFrequency = zeta < 1 ? omega * Math.sqrt(1 - zeta * zeta) : null;
      return {
        xMin: 0,
        xMax: 12,
        xStep: 2,
        curves: [{ fn: solution, color: DIAGRAM_COLORS.a }],
        segments: [{ x1: 0, y1: 0, x2: 12, y2: 0, color: DIAGRAM_COLORS.edge, dashed: true, width: 1 }],
        markers: [{ x: 0, y: 1 }],
        plotTitle: "The displacement of a damped spring",
        caption: "Blue is the solution starting from displacement 1 and zero speed. Green dashed is the rest position. More damping removes the wobble.",
        plotLabel: `A damped spring with damping ratio ${formatNumber(zeta, 2)} and stiffness ${formatNumber(omega, 1)}.`,
        rows: [
          { label: "Damping zeta", value: formatNumber(zeta, 2) },
          { label: "Stiffness omega", value: formatNumber(omega, 1) },
          { label: "Damped frequency", value: dampedFrequency === null ? "none" : formatNumber(dampedFrequency, 2) },
          { label: "Damped period", value: dampedFrequency === null ? "none" : formatNumber((2 * Math.PI) / dampedFrequency, 2) },
          { label: "Value at t = 2", value: formatNumber(solution(2), 2) },
        ],
        steps: (
          <>
            <p className="break-words">y'' + 2 zeta omega y' + omega² y = 0</p>
            <p className="break-words">
              {zeta < 1
                ? "Underdamped: the spring oscillates while the amplitude decays."
                : Math.abs(zeta - 1) < 1e-6
                  ? "Critically damped: the fastest return without oscillating."
                  : "Overdamped: the spring returns slowly without oscillating."}
            </p>
            <p className="break-words">
              {dampedFrequency === null
                ? "There is no damped frequency because the motion does not oscillate."
                : `Damped frequency = omega sqrt(1 - zeta²) = ${formatNumber(dampedFrequency, 2)}`}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          The damping ratio zeta decides the behaviour. Below 1 the system
          oscillates, at 1 it returns as fast as possible without overshoot, and
          above 1 it creeps back.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          Springs, suspension, circuits and buildings use this equation.
          Engineers pick damping to stop a wobble without making the response
          too slow.
        </p>
      </>
    }
  />
);
