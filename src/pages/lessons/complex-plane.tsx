import { CurveLesson } from "../../components/curve-lesson.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const ComplexPlane = () => (
  <CurveLesson
    title="Complex numbers on the plane"
    intro="A complex number pairs a real part with an imaginary part. Change both parts and watch the point, its distance from zero and its angle."
    level="grade-12"
    strand="complex"
    params={[
      { key: "re", label: "Real part", min: -5, max: 5, step: 0.1, initial: 3 },
      { key: "im", label: "Imaginary part", min: -5, max: 5, step: 0.1, initial: 4 },
    ]}
    build={({ re, im }) => {
      const modulus = Math.hypot(re, im);
      const argument = (Math.atan2(im, re) * 180) / Math.PI;
      return {
        xMin: -6,
        xMax: 6,
        yMin: -6,
        yMax: 6,
        xStep: 1,
        yStep: 1,
        extra: ({ toX, toY }) => (
          <>
            <circle
              cx={toX(0)}
              cy={toY(0)}
              r={toX(modulus) - toX(0)}
              fill="none"
              stroke={DIAGRAM_COLORS.b}
              strokeWidth={1.5}
              strokeDasharray="5 4"
            />
            <line x1={toX(0)} y1={toY(0)} x2={toX(re)} y2={toY(0)} stroke={DIAGRAM_COLORS.b} strokeWidth={1.5} strokeDasharray="4 3" />
            <line x1={toX(re)} y1={toY(0)} x2={toX(re)} y2={toY(im)} stroke={DIAGRAM_COLORS.b} strokeWidth={1.5} strokeDasharray="4 3" />
            <line x1={toX(0)} y1={toY(0)} x2={toX(re)} y2={toY(im)} stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
            <circle cx={toX(re)} cy={toY(im)} r={5} fill={DIAGRAM_COLORS.c} />
          </>
        ),
        plotTitle: "The complex plane",
        caption: "Blue is the arrow to the point, with purple marking the number. Green dashed lines show the real and imaginary parts and the circle of equal distance.",
        plotLabel: `The complex number ${formatNumber(re, 1)} plus ${formatNumber(im, 1)} i. Its modulus is ${formatNumber(modulus, 2)} and its argument is ${formatNumber(argument, 2)} degrees.`,
        rows: [
          { label: "Real part", value: formatNumber(re, 1) },
          { label: "Imaginary part", value: formatNumber(im, 1) },
          { label: "Modulus |z|", value: formatNumber(modulus, 2) },
          { label: "Argument", value: `${formatNumber(argument, 2)} degrees` },
          { label: "Conjugate", value: `${formatNumber(re, 1)} - ${formatNumber(im, 1)} i` },
        ],
        steps: (
          <>
            <p className="break-words">
              z = {formatNumber(re, 1)} + {formatNumber(im, 1)} i
            </p>
            <p className="break-words">
              |z| = sqrt(real² + imaginary²) = {formatNumber(modulus, 2)}
            </p>
            <p className="break-words">
              argument = atan2({formatNumber(im, 1)}, {formatNumber(re, 1)}) = {formatNumber(argument, 2)} degrees
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          The real part measures along the horizontal axis and the imaginary
          part along the vertical axis. The modulus is the distance from zero,
          and the argument is the angle from the positive real axis.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          Complex numbers describe alternating current, rotations and waves.
          Multiplying by a complex number can rotate and scale in one step.
        </p>
      </>
    }
  />
);
