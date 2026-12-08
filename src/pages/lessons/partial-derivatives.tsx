import { CurveLesson } from "../../components/curve-lesson.tsx";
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
      return {
        xMin: -4,
        xMax: 4,
        xStep: 1,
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
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          A partial derivative treats the other inputs as constants. Slicing the
          surface along one axis turns it into an ordinary curve, and its slope
          is the partial derivative.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          Partial derivatives describe heat flow, terrain slope and cost changes.
          Together they form the gradient, which points uphill.
        </p>
      </>
    }
  />
);
