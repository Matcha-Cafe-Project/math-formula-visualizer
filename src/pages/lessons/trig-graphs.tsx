import { CurveLesson } from "../../components/curve-lesson.tsx";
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
      { key: "c", label: "Phase shift C", min: -180, max: 180, step: 5, initial: 0, decimals: 0 },
    ]}
    build={({ a, b, c }) => {
      const radiansPerDegree = DEGREES_TO_RADIANS;
      const period = 360 / b;
      const f = (x: number) => a * Math.sin(b * (x - c) * radiansPerDegree);
      return {
        xMin: -360,
        xMax: 360,
        xStep: 90,
        yStep: 1,
        curves: [
          { fn: f, color: DIAGRAM_COLORS.a },
          { fn: () => a, color: DIAGRAM_COLORS.b, dashed: true, width: 1.5 },
          { fn: () => -a, color: DIAGRAM_COLORS.b, dashed: true, width: 1.5 },
          { fn: () => 0, color: DIAGRAM_COLORS.c, width: 1, dashed: true },
        ],
        markers: [{ x: c, y: 0 }],
        plotTitle: "The wave y = A sin(B(x - C))",
        caption: "Blue is the sine wave. Green dashed lines mark the top and bottom. Purple marks the phase shift.",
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
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          Amplitude is the height from the middle to a peak. Frequency B sets how
          many cycles fit in a full turn, so the period is 360 divided by B. The
          phase shift C moves the whole wave sideways.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          Sound, light and alternating current are waves. Amplitude sets volume
          or brightness, frequency sets pitch or colour, and phase lines up two
          signals.
        </p>
      </>
    }
  />
);
