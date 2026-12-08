import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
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
      const flat = Math.abs(m) < 1e-6;
      const xIntercept = flat ? null : -c / m;
      const xMarkers =
        xIntercept !== null && xIntercept >= -10 && xIntercept <= 10
          ? [{ x: xIntercept, y: 0, color: DIAGRAM_COLORS.b }]
          : [];
      return {
        xMin: -10,
        xMax: 10,
        xStep: 2,
        xLabel: "x",
        yLabel: "y",
        curves: [{ fn: (x) => m * x + c, color: DIAGRAM_COLORS.a }],
        markers: [{ x: 0, y: c }, ...xMarkers],
        plotTitle: "A straight line y = m x + c",
        caption: "Blue is the line. The purple dot marks the y intercept. The green dot marks the x intercept when it lies on the graph.",
        plotLabel: `A straight line with gradient ${formatNumber(m, 1)} and y intercept ${formatNumber(c, 1)}.`,
        rows: [
          { label: "Gradient m", value: formatNumber(m, 1) },
          { label: "Intercept c", value: formatNumber(c, 1) },
          { label: "y intercept", value: `(0, ${formatNumber(c, 1)})` },
          {
            label: "x intercept",
            value:
              xIntercept !== null
                ? formatNumber(xIntercept, 2)
                : Math.abs(c) < 1e-6
                  ? "every x"
                  : "none",
          },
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
      <LessonExplanation
        intro="The gradient m sets how steep the line is. The intercept c is where the line crosses the y axis."
        example={
          <>
            <p>
              Take a gradient of 2 and an intercept of 1. The line is y = 2x + 1,
              so it passes through (0, 1) and rises 2 units for every 1 unit
              across.
            </p>
            <p>
              It crosses the x axis where 2x + 1 = 0, so x = -0.5. The point
              (-0.5, 0) is the x intercept.
            </p>
          </>
        }
        formula="y = m x + c"
        tryThis={[
          "Set the gradient to 0. The line stays flat at y = c and has no x intercept unless c is also 0.",
          "Set the gradient to -1 and the intercept to 4. The line falls from (0, 4) and crosses the x axis at x = 4.",
          "Set the intercept to 0. The line passes through the origin, so the x and y intercepts meet at (0, 0).",
        ]}
      />
    }
  />
);
