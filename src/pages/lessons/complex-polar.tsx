import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const formatComplex = (real: number, imaginary: number, digits = 2) =>
  `${formatNumber(real, digits)} ${imaginary < 0 ? "-" : "+"} ${formatNumber(Math.abs(imaginary), digits)} i`;

export const ComplexPolar = () => (
  <CurveLesson
    title="Polar form and complex multiplication"
    intro="A complex number can be written as a length and an angle. Square it and the length squares while the angle doubles, which is what polar form makes visible."
    level="uni-1"
    strand="complex"
    params={[
      { key: "r", label: "Modulus r", min: 0.2, max: 3, step: 0.1, initial: 1.5 },
      { key: "angle", label: "Angle theta", min: -180, max: 180, step: 1, initial: 45, decimals: 0, unit: "degrees" },
    ]}
    build={({ r, angle }) => {
      const radians = (angle * Math.PI) / 180;
      const x = r * Math.cos(radians);
      const y = r * Math.sin(radians);
      const r2 = r * r;
      const angle2 = angle * 2;
      const x2 = r2 * Math.cos((angle2 * Math.PI) / 180);
      const y2 = r2 * Math.sin((angle2 * Math.PI) / 180);
      return {
        xMin: -10,
        xMax: 10,
        yMin: -10,
        yMax: 10,
        xStep: 2,
        yStep: 2,
        xLabel: "Real part",
        yLabel: "Imaginary part",
        segments: [
          { x1: 0, y1: 0, x2: x, y2: y, color: DIAGRAM_COLORS.a, width: 2.5 },
          { x1: 0, y1: 0, x2: x2, y2: y2, color: DIAGRAM_COLORS.b, width: 2 },
        ],
        markers: [
          { x, y, color: DIAGRAM_COLORS.a },
          { x: x2, y: y2, color: DIAGRAM_COLORS.b },
        ],
        plotTitle: "z and z² in the complex plane",
        caption: "Blue is z, drawn from the origin. Green is z². Squaring doubles the angle and squares the distance from zero.",
        plotLabel: `For z = ${formatComplex(x, y)}, the square is ${formatComplex(x2, y2)} with modulus ${formatNumber(r2, 2)} and angle ${formatNumber(angle2, 0)} degrees.`,
        rows: [
          { label: "Modulus r", value: formatNumber(r, 1) },
          { label: "Angle theta", value: `${formatNumber(angle, 0)} degrees` },
          { label: "z", value: formatComplex(x, y) },
          { label: "z²", value: formatComplex(x2, y2) },
          { label: "Modulus of z²", value: formatNumber(r2, 2) },
          { label: "Angle of z²", value: `${formatNumber(angle2, 0)} degrees` },
        ],
        steps: (
          <>
            <p className="break-words">
              z = r (cos theta + i sin theta) = {formatComplex(x, y)} at {formatNumber(angle, 0)} degrees
            </p>
            <p className="break-words">
              z² has modulus r² = {formatNumber(r, 1)}² = {formatNumber(r2, 2)}
            </p>
            <p className="break-words">
              z² has angle 2 theta = 2 x {formatNumber(angle, 0)} = {formatNumber(angle2, 0)} degrees
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="Polar form writes a complex number as a distance r and an angle theta. Multiplying two complex numbers multiplies the distances and adds the angles."
        example={
          <>
            <p>
              Take z = 2 at 30 degrees. Its square has modulus 2² = 4 and
              angle 2 x 30 = 60 degrees.
            </p>
            <p>
              In coordinates z is about 1.73 + 1.00i and z² is about
              2.00 + 3.46i. The arrow grows from length 2 to length 4 and turns
              from 30 to 60 degrees.
            </p>
          </>
        }
        formula="z = r(\cos\theta + i\sin\theta),\quad z^2 = r^2(\cos 2\theta + i\sin 2\theta)"
        tryThis={[
          "Set the modulus to 2 and the angle to 30 degrees. The square lands at modulus 4.00 and angle 60 degrees.",
          "Set the angle to 90 degrees. The square sits at 180 degrees on the negative real axis, so z² is a negative real number.",
          "Set the modulus to 0.5. The square shrinks to modulus 0.25 while the angle still doubles.",
        ]}
      />
    }
  />
);
