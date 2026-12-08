import { CurveLesson } from "../../components/curve-lesson.tsx";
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
        curves: [
          { fn: signal, color: DIAGRAM_COLORS.a },
          { fn: transform, color: DIAGRAM_COLORS.b, dashed: true, width: 2 },
        ],
        markers: [{ x: s, y: value }],
        plotTitle: "The signal and its transform",
        caption: "Blue is the decaying signal e^(-a t) against t. Green dashed is the transform 1 / (s + a) against s. Purple reads the transform at the chosen s.",
        plotLabel: `The signal e to the minus ${formatNumber(a, 1)} t and its Laplace transform 1 over s plus ${formatNumber(a, 1)}. At s equals ${formatNumber(s, 1)} the transform is ${formatNumber(value, 3)}.`,
        rows: [
          { label: "Decay a", value: formatNumber(a, 1) },
          { label: "Variable s", value: formatNumber(s, 1) },
          { label: "Transform F(s)", value: formatNumber(value, 3) },
          { label: "Signal at 0", value: formatNumber(signal(0), 2) },
          { label: "Signal at 1", value: formatNumber(signal(1), 3) },
        ],
        steps: (
          <>
            <p className="break-words">f(t) = e^(-a t) for t at least 0.</p>
            <p className="break-words">
              F(s) = the integral from 0 to infinity of e^(-s t) f(t) dt = 1 / (s + a)
            </p>
            <p className="break-words">
              At s = {formatNumber(s, 1)}: F(s) = 1 / ({formatNumber(s, 1)} + {formatNumber(a, 1)}) = {formatNumber(value, 3)}
            </p>
            <p className="break-words">
              The transform exists for s larger than -a, where the integral settles.
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          A Laplace transform changes the variable from time to s. Derivatives
          in time become simple multiplications in s, which turns a differential
          equation into algebra.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          Control engineers use it to design circuits and feedback loops. The
          transform value at each s records how much of a decaying wave the
          signal contains.
        </p>
      </>
    }
  />
);
