import { CurveLesson } from "../../components/curve-lesson.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const StraightLineGraphs = () => (
  <CurveLesson
    title="Gradient and straight-line graphs"
    intro="A straight line is set by how steep it is and where it crosses the y axis. Change the gradient and the intercept and watch the line and its equation move together."
    level="grade-10"
    strand="algebra"
    params={[
      { key: "m", label: "Gradient m", min: -5, max: 5, step: 0.1, initial: 2 },
      { key: "c", label: "Intercept c", min: -10, max: 10, step: 0.1, initial: 1 },
    ]}
    build={({ m, c }) => {
      const xIntercept = Math.abs(m) < 1e-6 ? null : -c / m;
      return {
        xMin: -10,
        xMax: 10,
        xStep: 2,
        curves: [{ fn: (x) => m * x + c, color: DIAGRAM_COLORS.a }],
        markers: [{ x: 0, y: c }],
        plotTitle: "A straight line y = m x + c",
        caption: "Blue is the line. The purple dot marks the y intercept. Green marks the x intercept when the line crosses the axis.",
        plotLabel: `A straight line with gradient ${formatNumber(m, 1)} and y intercept ${formatNumber(c, 1)}.`,
        rows: [
          { label: "Gradient m", value: formatNumber(m, 1) },
          { label: "Intercept c", value: formatNumber(c, 1) },
          { label: "y intercept", value: `(0, ${formatNumber(c, 1)})` },
          { label: "x intercept", value: xIntercept === null ? "none" : formatNumber(xIntercept, 2) },
        ],
        steps: (
          <>
            <p className="break-words">y = {formatNumber(m, 1)} x + {formatNumber(c, 1)}</p>
            <p className="break-words">
              x intercept: 0 = {formatNumber(m, 1)} x + {formatNumber(c, 1)}
            </p>
            <p className="break-words">
              {xIntercept === null
                ? "A gradient of zero gives a flat line that never crosses the x axis unless c is zero."
                : `x = ${formatNumber(xIntercept, 2)}`}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          The gradient measures rise over run. A gradient of 2 means the line
          climbs 2 units for every 1 unit across. The intercept c is where the
          line meets the y axis.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          Straight-line models describe constant speed, simple cost plans and
          conversions between units. A steeper line means a faster rate.
        </p>
      </>
    }
  />
);
