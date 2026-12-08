import { CurveLesson } from "../../components/curve-lesson.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const ExponentialGrowthDecay = () => (
  <CurveLesson
    title="Exponential growth and decay"
    intro="An exponential model multiplies by the same factor in every time step. Change the starting amount, the rate and the time and watch the curve and value update."
    level="grade-11"
    strand="logarithms"
    params={[
      { key: "a", label: "Starting amount A", min: 0.5, max: 10, step: 0.1, initial: 5 },
      { key: "r", label: "Rate r", min: -0.5, max: 0.5, step: 0.01, initial: 0.2, decimals: 2 },
      { key: "t", label: "Time t", min: 0, max: 10, step: 0.1, initial: 4 },
    ]}
    build={({ a, r, t }) => {
      const value = a * Math.exp(r * t);
      const doubling = Math.abs(r) < 1e-9 ? null : Math.LN2 / Math.abs(r);
      return {
        xMin: 0,
        xMax: 10,
        xStep: 2,
        curves: [{ fn: (x) => a * Math.exp(r * x), color: DIAGRAM_COLORS.a }],
        markers: [{ x: t, y: value }],
        plotTitle: "The curve y = A e to the r t",
        caption: "Blue is the exponential curve. The purple dot marks the chosen time and its value.",
        plotLabel: `An exponential curve starting at ${formatNumber(a, 1)} with rate ${formatNumber(r, 2)}. At time ${formatNumber(t, 1)} the value is ${formatNumber(value, 2)}.`,
        rows: [
          { label: "Starting amount A", value: formatNumber(a, 1) },
          { label: "Rate r", value: formatNumber(r, 2) },
          { label: "Time t", value: formatNumber(t, 1) },
          { label: "Value", value: formatNumber(value, 2) },
          { label: r < 0 ? "Half-life" : "Doubling time", value: doubling === null ? "none" : formatNumber(doubling, 2) },
        ],
        steps: (
          <>
            <p className="break-words">
              Value = A x e^(r t) = {formatNumber(a, 1)} x e^({formatNumber(r, 2)} x {formatNumber(t, 1)}) = {formatNumber(value, 2)}
            </p>
            <p className="break-words">
              {r < 0
                ? `Half-life = ln(2) / |r| = ${formatNumber(doubling ?? 0, 2)}`
                : r > 0
                  ? `Doubling time = ln(2) / r = ${formatNumber(doubling ?? 0, 2)}`
                  : "A rate of zero keeps the amount constant."}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          In an exponential model the amount changes by a fixed percentage, not
          a fixed amount. A positive rate grows the curve, and a negative rate
          shrinks it toward zero.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          Population growth, compound interest and radioactive decay all use
          this shape. The doubling time or half-life says how long one cycle
          takes.
        </p>
      </>
    }
  />
);
