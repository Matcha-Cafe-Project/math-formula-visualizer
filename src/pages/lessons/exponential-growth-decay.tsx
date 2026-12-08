import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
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
      const safeA = Math.min(10, Math.max(0.5, a));
      const safeR = Math.min(0.5, Math.max(-0.5, r));
      const safeT = Math.min(10, Math.max(0, t));
      const value = safeA * Math.exp(safeR * safeT);
      const doubling = Math.abs(safeR) < 1e-9 ? null : Math.LN2 / Math.abs(safeR);
      const peak = safeR >= 0 ? safeA * Math.exp(safeR * 10) : safeA;
      return {
        xMin: 0,
        xMax: 10,
        xStep: 2,
        yMin: 0,
        yMax: Math.max(1, peak * 1.05),
        xLabel: "Time t",
        yLabel: "Amount y",
        curves: [{ fn: (x) => safeA * Math.exp(safeR * x), color: DIAGRAM_COLORS.a }],
        markers: [{ x: safeT, y: value }],
        plotTitle: "The curve y = A e to the r t",
        caption: "Blue is the exponential curve. The purple dot marks the chosen time and its value.",
        plotLabel: `An exponential curve starting at ${formatNumber(safeA, 1)} with rate ${formatNumber(safeR, 2)}. At time ${formatNumber(safeT, 1)} the value is ${formatNumber(value, 2)}.`,
        rows: [
          { label: "Starting amount A", value: formatNumber(safeA, 1) },
          { label: "Rate r", value: formatNumber(safeR, 2) },
          { label: "Time t", value: formatNumber(safeT, 1) },
          { label: "Value", value: formatNumber(value, 2) },
          { label: safeR < 0 ? "Half-life" : "Doubling time", value: doubling === null ? "none" : formatNumber(doubling, 2) },
        ],
        steps: (
          <>
            <p className="break-words">
              Value = A times e raised to (r times t) = {formatNumber(safeA, 1)} times e raised to ({formatNumber(safeR, 2)} times {formatNumber(safeT, 1)}) = {formatNumber(value, 2)}
            </p>
            <p className="break-words">
              {safeR < 0
                ? `Half-life = ln(2) / |r| = ${formatNumber(doubling ?? 0, 2)}`
                : safeR > 0
                  ? `Doubling time = ln(2) / r = ${formatNumber(doubling ?? 0, 2)}`
                  : "A rate of zero keeps the amount constant."}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="An exponential model multiplies by the same factor in every equal time step. A positive rate grows the amount and a negative rate shrinks it toward zero."
        example={
          <>
            <p>
              Start with 5 and a rate of 0.2. After 4 time units the amount is
              5 times e raised to 0.8, which is about 11.13.
            </p>
            <p>
              The doubling time is ln 2 divided by 0.2, about 3.47 time units.
              With a rate of -0.2 the same amount falls to about 2.25 after 4
              steps, and its half-life is also about 3.47.
            </p>
          </>
        }
        formula="y = A e^{r t} \qquad t_{\text{double}} = \frac{\ln 2}{|r|}"
        tryThis={[
          "Set the rate to 0. At time 10 the value stays at the starting amount and the curve is a flat line.",
          "Set the rate to -0.5 and the time to 10. With a start of 5 the value drops to about 0.03 and the curve flattens toward zero.",
          "Set the starting amount to 10 and the rate to 0.5. At time 10 the value passes 1400 and the y axis rescales, but the shape stays the same.",
        ]}
      />
    }
  />
);
