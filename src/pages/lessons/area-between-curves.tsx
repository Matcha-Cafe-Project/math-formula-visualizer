import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const AreaBetweenCurves = () => (
  <CurveLesson
    title="Area between two curves"
    intro="The gap between two curves becomes a single integral of their difference. Change the curves and watch the shaded region and its area change."
    level="grade-12"
    strand="calculus"
    params={[
      { key: "a", label: "Curve top a", min: -2, max: 8, step: 0.1, initial: 5 },
      { key: "b", label: "Curve bottom b", min: -3, max: 3, step: 0.1, initial: 1 },
    ]}
    build={({ a, b }) => {
      const difference = a - b;
      const crossing = difference > 0 ? Math.sqrt(2 * difference) : null;
      const area = crossing === null ? 0 : (4 / 3) * crossing * difference;
      const top = (x: number) => a - (x * x) / 2;
      const bottom = () => b;
      const gap = (x: number) => top(x) - bottom();
      return {
        xMin: -6,
        xMax: 6,
        xStep: 2,
        xLabel: "x",
        yLabel: "y",
        curves: [
          { fn: top, color: DIAGRAM_COLORS.a },
          { fn: bottom, color: DIAGRAM_COLORS.b, dashed: true, width: 2 },
        ],
        shades:
          crossing === null
            ? []
            : [{ fn: gap, from: -crossing, to: crossing, color: DIAGRAM_COLORS.c, opacity: 0.25 }],
        markers:
          crossing === null
            ? []
            : [
                { x: -crossing, y: bottom() },
                { x: crossing, y: bottom() },
              ],
        plotTitle: "The area between a parabola and a line",
        caption: "Blue is the parabola and green dashed is the horizontal line. Purple shades the area between them where the parabola sits above.",
        plotLabel:
          crossing === null
            ? `The parabola with top ${formatNumber(a, 1)} and the line at ${formatNumber(b, 1)} do not cross, so no area is enclosed.`
            : `The area between the parabola and the line, with top ${formatNumber(a, 1)} and bottom ${formatNumber(b, 1)}. The area is ${formatNumber(area, 2)}.`,
        rows: [
          { label: "Curve top a", value: formatNumber(a, 1) },
          { label: "Curve bottom b", value: formatNumber(b, 1) },
          { label: "Crossings", value: crossing === null ? "none" : `±${formatNumber(crossing, 2)}` },
          { label: "Area", value: crossing === null ? "no enclosed area" : formatNumber(area, 2) },
        ],
        steps: (
          <>
            <p className="break-words">
              The curves meet where {formatNumber(a, 1)} - x² / 2 = {formatNumber(b, 1)}.
            </p>
            <p className="break-words">
              {crossing === null
                ? "The parabola never rises above the line, so there is no enclosed region."
                : `The crossings are x = ± ${formatNumber(crossing, 2)}.`}
            </p>
            <p className="break-words">
              {crossing === null
                ? "Area = none, because the gap is negative everywhere."
                : `Area = the integral of (top - bottom) across the crossings = ${formatNumber(area, 2)}`}
            </p>
          </>
        ),
        warning:
          crossing === null
            ? "The top curve must sit above the bottom curve to enclose an area."
            : null,
      };
    }}
    explanation={
      <LessonExplanation
        intro="The area between two curves is the integral of the upper curve minus the lower curve. The region is bounded by the points where the curves cross."
        example={
          <>
            <p>
              Take the parabola y = 5 - x²/2 and the line y = 1. They meet where
              x²/2 = 4, so x = 2.83 and x = -2.83.
            </p>
            <p>
              The area is the integral of 4 - x²/2 across that gap, which is
              about 15.08 square units.
            </p>
          </>
        }
        formula="A = \int_{x_1}^{x_2} \left(f(x) - g(x)\right)\,dx"
        tryThis={[
          "Set the top to 1 and the bottom to 1. The curves touch at one point and the shaded area disappears.",
          "Set the top to 5 and the bottom to 1. The crossings move to about ±2.83 and the area is about 15.08.",
          "Set the top to 0 and the bottom to 2. The parabola sits below the line everywhere, so no area is enclosed and the plot shows no shading.",
        ]}
      />
    }
  />
);
