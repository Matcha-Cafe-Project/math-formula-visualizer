import { CurveLesson } from "../../components/curve-lesson.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const ComplexPolar = () => (
  <CurveLesson
    title="Polar form and complex multiplication"
    intro="A complex number can be written as a length and an angle. Square it and the length squares while the angle doubles, which is what polar form makes visible."
    level="uni-1"
    strand="complex"
    params={[
      { key: "r", label: "Modulus r", min: 0.2, max: 3, step: 0.1, initial: 1.5 },
      { key: "angle", label: "Angle theta", min: -180, max: 180, step: 1, initial: 45, decimals: 0 },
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
        plotLabel: `The complex number with modulus ${formatNumber(r, 1)} and angle ${formatNumber(angle, 0)} degrees is ${formatNumber(x, 2)} plus ${formatNumber(y, 2)} i. Its square has modulus ${formatNumber(r2, 2)} and angle ${formatNumber(angle2, 0)} degrees.`,
        rows: [
          { label: "Modulus r", value: formatNumber(r, 1) },
          { label: "Angle theta", value: `${formatNumber(angle, 0)} degrees` },
          { label: "z", value: `${formatNumber(x, 2)} + ${formatNumber(y, 2)} i` },
          { label: "Modulus of z²", value: formatNumber(r2, 2) },
          { label: "Angle of z²", value: `${formatNumber(angle2, 0)} degrees` },
        ],
        steps: (
          <>
            <p className="break-words">
              z = r (cos theta + i sin theta) = {formatNumber(r, 1)} at {formatNumber(angle, 0)} degrees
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
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          Polar form writes a complex number as a distance and an angle. When
          you multiply two complex numbers, the distances multiply and the
          angles add. Squaring is the special case with two equal numbers.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          This rule drives rotations. Repeated multiplication by a unit complex
          number steps around a circle, which is how digital filters and
          phasors work.
        </p>
      </>
    }
  />
);
