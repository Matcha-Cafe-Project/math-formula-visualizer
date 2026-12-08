import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const formatComplex = (real: number, imaginary: number, digits = 1) =>
  `${formatNumber(real, digits)} ${imaginary < 0 ? "-" : "+"} ${formatNumber(Math.abs(imaginary), digits)} i`;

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
        xMin: -8,
        xMax: 8,
        yMin: -8,
        yMax: 8,
        xStep: 2,
        yStep: 2,
        xLabel: "Real part",
        yLabel: "Imaginary part",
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
        plotLabel: `For z = ${formatComplex(re, im)}, the modulus is ${formatNumber(modulus, 2)} and the argument is ${formatNumber(argument, 2)} degrees.`,
        rows: [
          { label: "Real part", value: formatNumber(re, 1) },
          { label: "Imaginary part", value: formatNumber(im, 1) },
          { label: "Modulus |z|", value: formatNumber(modulus, 2) },
          { label: "Argument", value: `${formatNumber(argument, 2)} degrees` },
          { label: "Conjugate", value: formatComplex(re, -im) },
        ],
        steps: (
          <>
            <p className="break-words">z = {formatComplex(re, im)}</p>
            <p className="break-words">
              |z| = sqrt({formatNumber(re, 1)}² + {formatNumber(im, 1)}²) = {formatNumber(modulus, 2)}
            </p>
            <p className="break-words">
              argument = atan2({formatNumber(im, 1)}, {formatNumber(re, 1)}) = {formatNumber(argument, 2)} degrees
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="The real part measures along the horizontal axis and the imaginary part along the vertical axis. The modulus is the distance from zero and the argument is the angle from the positive real axis."
        example={
          <>
            <p>
              Take z = 3 + 4i. The real part is 3 and the imaginary part is 4,
              so the point sits 3 units right and 4 units up.
            </p>
            <p>
              The modulus is sqrt(9 + 16) = 5. The argument is
              atan2(4, 3) = 53.13 degrees, in the first quadrant.
            </p>
          </>
        }
        formula="z = a + bi,\quad |z| = \sqrt{a^2 + b^2},\quad \arg z = \operatorname{atan2}(b, a)"
        tryThis={[
          "Set the real part to 0 and the imaginary part to 3. The point moves onto the vertical axis and the argument reads 90.00 degrees.",
          "Set the real part to -3 and the imaginary part to 3. The point sits in the second quadrant where atan2 returns 135.00 degrees, not 45.00.",
          "Set both parts to 0. The modulus falls to 0.00 and the circle shrinks to the origin.",
        ]}
      />
    }
  />
);
