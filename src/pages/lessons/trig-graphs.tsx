import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const DEGREES_TO_RADIANS = Math.PI / 180;

export const TrigGraphs = () => (
  <CurveLesson
    title="Amplitude, period and phase"
    intro="A sine wave is set by its height, how often it repeats and where it starts. Change the three numbers and watch the wave and its equation change together."
    level="grade-11"
    strand="trigonometry"
    params={[
      { key: "a", label: "Amplitude A", min: 0.2, max: 3, step: 0.1, initial: 1 },
      { key: "b", label: "Frequency B", min: 0.5, max: 4, step: 0.1, initial: 1 },
      { key: "c", label: "Phase shift C", min: -180, max: 180, step: 5, initial: 0, decimals: 0, unit: "degrees" },
    ]}
    build={({ a, b, c }) => {
      const radiansPerDegree = DEGREES_TO_RADIANS;
      const period = 360 / b;
      const yStep = a <= 0.5 ? 0.2 : a <= 1 ? 0.5 : 1;
      const f = (x: number) => a * Math.sin(b * (x - c) * radiansPerDegree);
      return {
        xMin: -360,
        xMax: 360,
        xStep: 90,
        yStep,
        xLabel: "Angle x (degrees)",
        yLabel: "y",
        curves: [
          { fn: f, color: DIAGRAM_COLORS.a },
          { fn: () => a, color: DIAGRAM_COLORS.b, dashed: true, width: 1.5 },
          { fn: () => -a, color: DIAGRAM_COLORS.b, dashed: true, width: 1.5 },
          { fn: () => 0, color: DIAGRAM_COLORS.c, width: 1, dashed: true },
        ],
        markers: [{ x: c, y: 0 }],
        plotTitle: "The wave y = A sin(B(x - C))",
        caption: "Blue is the sine wave. Green dashed lines mark the top and bottom of the wave. The purple dot marks the phase shift, and the purple dashed line is the middle.",
        plotLabel: `A sine wave with amplitude ${formatNumber(a, 1)}, frequency ${formatNumber(b, 1)} and phase shift ${formatNumber(c, 0)} degrees. Its period is ${formatNumber(period, 2)} degrees.`,
        rows: [
          { label: "Amplitude A", value: formatNumber(a, 1) },
          { label: "Frequency B", value: formatNumber(b, 1) },
          { label: "Period 360 / B", value: `${formatNumber(period, 2)} degrees` },
          { label: "Phase shift C", value: `${formatNumber(c, 0)} degrees` },
          { label: "Maximum", value: formatNumber(a, 2) },
          { label: "Minimum", value: formatNumber(-a, 2) },
        ],
        steps: (
          <>
            <p className="break-words">
              y = {formatNumber(a, 1)} sin({formatNumber(b, 1)}(x - ({formatNumber(c, 0)})))
            </p>
            <p className="break-words">
              Period = 360 / B = 360 / {formatNumber(b, 1)} = {formatNumber(period, 2)} degrees
            </p>
            <p className="break-words">
              The wave reaches {formatNumber(a, 2)} at the top and {formatNumber(-a, 2)} at the bottom.
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="Amplitude A is the height from the middle line to a peak. The frequency B sets how many cycles fit in 360 degrees, so the period is 360 divided by B."
        example={
          <>
            <p>
              Take A = 2, B = 2 and C = 30. The wave is y = 2 sin(2(x - 30)
              degrees) and its period is 180 degrees.
            </p>
            <p>
              At x = 30 the wave is at 0. At x = 75 it reaches its maximum of 2,
              because 2 times (75 - 30) is 90 degrees and sin 90 is 1.
            </p>
          </>
        }
        formula="y = A \sin\left(B(x - C)^\circ\right) \qquad P = \frac{360^\circ}{B}"
        tryThis={[
          "Set A to 3. The wave peaks at 3 and troughs at -3 while the green dashed limits spread to match.",
          "Set B to 4. The period drops to 90 degrees, so eight full cycles fit across the 720 degree view.",
          "Set C to 90. The wave shifts right by a quarter turn and the purple marker moves to x = 90.",
        ]}
      />
    }
  />
);
