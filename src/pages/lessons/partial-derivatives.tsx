import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const PartialDerivatives = () => (
  <CurveLesson
    title="Partial derivatives"
    intro="A surface depends on two inputs. A partial derivative holds one input still and measures the slope along the other. Slice the surface and watch the two slopes."
    level="uni-1"
    strand="multivariable"
    params={[
      { key: "a", label: "x² weight a", min: -2, max: 2, step: 0.1, initial: 1 },
      { key: "b", label: "y² weight b", min: -2, max: 2, step: 0.1, initial: 0.5 },
      { key: "x0", label: "Point x", min: -3, max: 3, step: 0.1, initial: 1 },
      { key: "y0", label: "Point y", min: -3, max: 3, step: 0.1, initial: 1 },
    ]}
    build={({ a, b, x0, y0 }) => {
      const slice = (x: number) => a * x * x + b * y0 * y0;
      const slopeX = 2 * a * x0;
      const slopeY = 2 * b * y0;
      const value = slice(x0);
      const base = b * y0 * y0;
      const span = 16 * Math.abs(a);
      const curveLow = a < 0 ? base - span : base;
      const curveHigh = a > 0 ? base + span : base;
      const tangent = Math.abs(slopeX) * 1.2;
      const yMin = Math.min(curveLow, value - tangent) - 1;
      const yMax = Math.max(curveHigh, value + tangent) + 1;
      return {
        xMin: -4,
        xMax: 4,
        yMin,
        yMax,
        xStep: 1,
        xLabel: "x (units)",
        yLabel: "f(x, y) (units)",
        curves: [{ fn: slice, color: DIAGRAM_COLORS.a }],
        segments: [
          {
            x1: x0 - 1.2,
            y1: value - slopeX * 1.2,
            x2: x0 + 1.2,
            y2: value + slopeX * 1.2,
            color: DIAGRAM_COLORS.b,
            width: 2,
          },
        ],
        markers: [{ x: x0, y: value }],
        plotTitle: "A slice through the surface at y = y0",
        caption: "Blue is the surface cut along the fixed y value. Green is the tangent line, whose slope is the partial derivative in x. Purple is the chosen point.",
        plotLabel: `The surface with weights ${formatNumber(a, 1)} and ${formatNumber(b, 1)}, sliced at y equals ${formatNumber(y0, 1)}. The partial derivative in x is ${formatNumber(slopeX, 2)} and in y is ${formatNumber(slopeY, 2)}.`,
        rows: [
          { label: "Point (x, y)", value: `(${formatNumber(x0, 1)}, ${formatNumber(y0, 1)})` },
          { label: "f(x, y)", value: formatNumber(value, 2) },
          { label: "∂f/∂x", value: formatNumber(slopeX, 2) },
          { label: "∂f/∂y", value: formatNumber(slopeY, 2) },
          { label: "Gradient length", value: formatNumber(Math.hypot(slopeX, slopeY), 2) },
        ],
        steps: (
          <>
            <p className="break-words">f(x, y) = a x² + b y²</p>
            <p className="break-words">∂f/∂x = 2 a x = 2({formatNumber(a, 1)})({formatNumber(x0, 1)}) = {formatNumber(slopeX, 2)}</p>
            <p className="break-words">∂f/∂y = 2 b y = 2({formatNumber(b, 1)})({formatNumber(y0, 1)}) = {formatNumber(slopeY, 2)}</p>
            <p className="break-words">
              The gradient points in the direction of steepest increase, with length {formatNumber(Math.hypot(slopeX, slopeY), 2)}.
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="A partial derivative measures how a surface changes along one axis while the other input stays fixed. Slicing the surface turns it into a one-variable curve whose slope is that partial derivative."
        example={
          <>
            <p>
              Take f(x, y) = x² + 0.5 y² at the point (1, 1). The x slope is 2x
              = 2 and the y slope is y = 1, so the gradient is (2, 1).
            </p>
            <p>
              Move x by 0.1 with y fixed: f rises by about 0.2, matching the
              slope of 2. Move y by 0.1 instead: f rises by about 0.1, matching
              the slope of 1.
            </p>
          </>
        }
        formula="\frac{\partial f}{\partial x} = 2ax \qquad \frac{\partial f}{\partial y} = 2by"
        tryThis={[
          "Set a = 2 and move x from 1 to 2 with y fixed at 1. The ∂f/∂x row doubles from 2 to 4 while ∂f/∂y stays at 1.",
          "Set b = -2 with y = 1. The surface curves downward along y and the ∂f/∂y row turns negative, while the x slice only shifts.",
          "Set the point to x = 0 and y = 0. Both slopes read 0 because the point sits at the flat center of the surface.",
        ]}
      />
    }
  />
);
