import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const LaplaceTransform = () => (
  <CurveLesson
    title="Laplace transforms"
    intro="A Laplace transform turns a signal in time into a function of a new variable s. Change the decay rate and read the transform value at a chosen s."
    level="uni-4"
    strand="differential-equations"
    params={[
      { key: "a", label: "Decay a", min: 0.1, max: 2, step: 0.1, initial: 1 },
      { key: "s", label: "Transform variable s", min: 0.5, max: 5, step: 0.1, initial: 2 },
    ]}
    build={({ a, s }) => {
      const signal = (t: number) => Math.exp(-a * t);
      const transform = (value: number) => 1 / (value + a);
      const value = transform(s);
      return {
        xMin: 0,
        xMax: 5,
        xStep: 1,
        xLabel: "t or s",
        yLabel: "f(t) or F(s)",
        curves: [
          { fn: signal, color: DIAGRAM_COLORS.a },
          { fn: transform, color: DIAGRAM_COLORS.b, dashed: true, width: 2 },
        ],
        markers: [{ x: s, y: value }],
        plotTitle: "The signal and its transform",
        caption: "Blue is the signal exp(-a t) against t. Green dashed is the transform 1 / (s + a) against s. Purple marks the transform at the chosen s.",
        plotLabel: `The signal exp(-${formatNumber(a, 1)} t) and its Laplace transform 1 over s plus ${formatNumber(a, 1)}. At s = ${formatNumber(s, 1)} the transform is ${formatNumber(value, 3)}.`,
        rows: [
          { label: "Decay a", value: formatNumber(a, 1) },
          { label: "Variable s", value: formatNumber(s, 1) },
          { label: "Signal at 0", value: formatNumber(signal(0), 2) },
          { label: "Signal at 1", value: formatNumber(signal(1), 3) },
          { label: "Transform F(s)", value: formatNumber(value, 3) },
          { label: "Pole at -a", value: formatNumber(-a, 1) },
          { label: "Converges for", value: `s > ${formatNumber(-a, 1)}` },
        ],
        steps: (
          <>
            <p className="break-words">
              The signal is exp(-a t) for t at least 0, written exp(-a t) u(t) with u the unit step.
            </p>
            <p className="break-words">
              F(s) = the integral from 0 to infinity of exp(-s t) exp(-a t) dt = 1 / (s + a)
            </p>
            <p className="break-words">
              At s = {formatNumber(s, 1)}: F(s) = 1 / ({formatNumber(s, 1)} + {formatNumber(a, 1)}) = {formatNumber(value, 3)}
            </p>
            <p className="break-words">
              The transform exists for s greater than -a, where the integral converges.
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="A Laplace transform changes a signal in time into a function of s. Derivatives become multiplication, so a differential equation turns into algebra."
        example={
          <>
            <p>
              Take a = 2 and s = 3. The signal is exp(-2t) for t at least 0 and
              its transform is 1 / (s + 2).
            </p>
            <p>
              At s = 3 the transform value is 1 / 5 = 0.20. The signal itself has
              fallen to exp(-2) = 0.14 by t = 1.
            </p>
          </>
        }
        formula="\mathcal{L}\{e^{-at}\} = \frac{1}{s+a} \qquad \mathcal{L}\{f(t)\} = \int_0^\infty e^{-st} f(t)\,dt"
        tryThis={[
          "Set s to 3 with a at 1. The transform is 1 / 4 = 0.25.",
          "Set the decay a to 2. The signal at t = 1 falls to 0.14 and the transform at each s shrinks as well.",
          "Set s to 0.5 with a at 1. The transform reaches 0.67, its largest value in this range.",
        ]}
      />
    }
  />
);
