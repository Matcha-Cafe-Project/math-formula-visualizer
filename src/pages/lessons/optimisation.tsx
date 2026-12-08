import { CurveLesson } from "../../components/curve-lesson.tsx";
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
        caption: "Blue is f(x). Green dashed is f'(x). Purple marks the local maximum and green marks the local minimum.",
        plotLabel: `The cubic with turn ${formatNumber(a, 1)} and lift ${formatNumber(b, 1)}. Its maximum is at x equals ${formatNumber(-root, 2)} and its minimum at x equals ${formatNumber(root, 2)}.`,
        rows: [
          { label: "Turn a", value: formatNumber(a, 1) },
          { label: "Lift b", value: formatNumber(b, 1) },
          { label: "Maximum", value: `(${formatNumber(-root, 2)}, ${formatNumber(f(-root), 2)})` },
          { label: "Minimum", value: `(${formatNumber(root, 2)}, ${formatNumber(f(root), 2)})` },
        ],
        steps: (
          <>
            <p className="break-words">f(x) = x³ / 3 - a x + b</p>
            <p className="break-words">f'(x) = x² - a = 0 gives x = ± sqrt(a)</p>
            <p className="break-words">
              x = ± sqrt({formatNumber(a, 1)}) = ± {formatNumber(root, 2)}
            </p>
            <p className="break-words">
              f''(x) = 2x, so the negative root is a maximum and the positive root is a minimum.
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          At a turning point the tangent is flat, so the derivative is zero.
          The second derivative tells you whether the curve is opening upward or
          downward there.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          Optimisation finds the best size, cost or speed. Companies use it to
          set prices, and engineers use it to choose dimensions that minimise
          material.
        </p>
      </>
    }
  />
);
