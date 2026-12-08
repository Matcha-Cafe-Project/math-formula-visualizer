import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const Optimisation = () => (
  <CurveLesson
    title="Optimisation with derivatives"
    intro="A smooth curve turns at the points where its derivative is zero. Change the shape and watch those turning points and their values move."
    level="grade-12"
    strand="calculus"
    params={[
      { key: "a", label: "Turn a", min: 0.1, max: 10, step: 0.1, initial: 4 },
      { key: "b", label: "Lift b", min: -10, max: 10, step: 0.1, initial: 0 },
    ]}
    build={({ a, b }) => {
      const f = (x: number) => x ** 3 / 3 - a * x + b;
      const derivative = (x: number) => x * x - a;
      const root = Math.sqrt(a);
      return {
        xMin: -6,
        xMax: 6,
        xStep: 2,
        xLabel: "x",
        yLabel: "f(x) and f'(x)",
        curves: [
          { fn: f, color: DIAGRAM_COLORS.a },
          { fn: derivative, color: DIAGRAM_COLORS.b, dashed: true, width: 2 },
          { fn: () => 0, color: DIAGRAM_COLORS.edge, width: 1, dashed: true, from: -6, to: 6 },
        ],
        markers: [
          { x: -root, y: f(-root), color: DIAGRAM_COLORS.c },
          { x: root, y: f(root), color: DIAGRAM_COLORS.b },
        ],
        plotTitle: "A cubic and its derivative",
        caption: "Blue is f(x). Green dashed is f'(x), which crosses zero at both turning points. Purple marks the local maximum and green marks the local minimum.",
        plotLabel: `The cubic with turn ${formatNumber(a, 1)} and lift ${formatNumber(b, 1)}. Its local maximum is at x = ${formatNumber(-root, 2)} and its local minimum at x = ${formatNumber(root, 2)}. The edge values are ${formatNumber(f(-6), 2)} at x = -6 and ${formatNumber(f(6), 2)} at x = 6.`,
        rows: [
          { label: "Turn a", value: formatNumber(a, 1) },
          { label: "Lift b", value: formatNumber(b, 1) },
          { label: "Local max x", value: formatNumber(-root, 2) },
          { label: "Local max y", value: formatNumber(f(-root), 2) },
          { label: "Local min x", value: formatNumber(root, 2) },
          { label: "Local min y", value: formatNumber(f(root), 2) },
          { label: "f at x = -6", value: formatNumber(f(-6), 2) },
          { label: "f at x = 6", value: formatNumber(f(6), 2) },
        ],
        steps: (
          <>
            <p className="break-words">f(x) = x³ / 3 - a x + b</p>
            <p className="break-words">f'(x) = x² - a = 0 gives x = ±√a</p>
            <p className="break-words">
              x = ±√({formatNumber(a, 1)}) = ± {formatNumber(root, 2)}
            </p>
            <p className="break-words">
              f''(x) = 2x, so the negative root is a local maximum and the positive root is a local minimum.
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="At a turning point the tangent is flat, so the derivative is zero. The second derivative says whether the curve opens upward or downward there."
        example={
          <>
            <p>
              Take a = 4 and b = 0, so f(x) = x³ / 3 - 4x. Setting f'(x) = x² -
              4 to zero gives x = -2 and x = 2.
            </p>
            <p>
              Since f''(x) = 2x, x = -2 is a local maximum at 5.33 and x = 2 is
              a local minimum at -5.33.
            </p>
          </>
        }
        formula="f'(x)=0 \qquad f''(x)>0 \text{ gives a local minimum} \qquad f''(x)<0 \text{ gives a local maximum}"
        tryThis={[
          "Set a to 1 and b to 0. The turning points move to x = -1 and x = 1, closer to the y axis.",
          "Set b to 5 with a at 4. The whole curve and both turning points rise by 5, while their x values stay at -2 and 2.",
          "Set a to 0.1. The turning points nearly merge at x = -0.32 and x = 0.32 and the curve is almost flat between them.",
        ]}
      />
    }
  />
);
