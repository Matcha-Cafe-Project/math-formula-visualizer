import { CurveLesson } from "../../components/curve-lesson.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const DeterminantsInverses = () => (
  <CurveLesson
    title="Determinants and inverses"
    intro="The determinant measures how a matrix scales area. If it is not zero, the matrix has an inverse that undoes it. Change the four entries and watch both."
    level="uni-1"
    strand="linear-algebra"
    params={[
      { key: "a", label: "Entry a", min: -2, max: 2, step: 0.1, initial: 1 },
      { key: "b", label: "Entry b", min: -2, max: 2, step: 0.1, initial: 0.5 },
      { key: "c", label: "Entry c", min: -2, max: 2, step: 0.1, initial: 0 },
      { key: "d", label: "Entry d", min: -2, max: 2, step: 0.1, initial: 1 },
    ]}
    build={({ a, b, c, d }) => {
      const determinant = a * d - b * c;
      const invertible = Math.abs(determinant) > 0.05;
      const image = [
        { x: 0, y: 0 },
        { x: a, y: c },
        { x: a + b, y: c + d },
        { x: b, y: d },
      ];
      return {
        xMin: -4,
        xMax: 4,
        yMin: -4,
        yMax: 4,
        xStep: 1,
        yStep: 1,
        extra: ({ toX, toY }) => (
          <>
            <polygon
              points={`${toX(0)},${toY(0)} ${toX(1)},${toY(0)} ${toX(1)},${toY(1)} ${toX(0)},${toY(1)}`}
              fill="none"
              stroke={DIAGRAM_COLORS.b}
              strokeWidth={1.5}
              strokeDasharray="5 4"
            />
            <polygon
              points={image.map((point) => `${toX(point.x)},${toY(point.y)}`).join(" ")}
              fill={DIAGRAM_COLORS.a}
              fillOpacity={0.2}
              stroke={DIAGRAM_COLORS.a}
              strokeWidth={2.5}
            />
            <circle cx={toX(image[2].x)} cy={toY(image[2].y)} r={4.5} fill={DIAGRAM_COLORS.c} />
          </>
        ),
        plotTitle: "The unit square and its image",
        caption: "Green dashed is the unit square. Blue is where the matrix sends it. The purple dot follows the corner that started at (1, 1).",
        plotLabel: `A matrix with entries ${formatNumber(a, 1)}, ${formatNumber(b, 1)}, ${formatNumber(c, 1)} and ${formatNumber(d, 1)}. Its determinant is ${formatNumber(determinant, 2)}.`,
        rows: [
          { label: "Determinant", value: formatNumber(determinant, 2) },
          { label: "Area scale", value: formatNumber(Math.abs(determinant), 2) },
          { label: "Inverse a", value: invertible ? formatNumber(d / determinant, 2) : "none" },
          { label: "Inverse b", value: invertible ? formatNumber(-b / determinant, 2) : "none" },
          { label: "Inverse c", value: invertible ? formatNumber(-c / determinant, 2) : "none" },
          { label: "Inverse d", value: invertible ? formatNumber(a / determinant, 2) : "none" },
        ],
        steps: (
          <>
            <p className="break-words">
              det = a d - b c = ({formatNumber(a, 1)})({formatNumber(d, 1)}) - ({formatNumber(b, 1)})({formatNumber(c, 1)}) = {formatNumber(determinant, 2)}
            </p>
            <p className="break-words">
              The inverse is 1 / det times [d, -b; -c, a].
            </p>
            <p className="break-words">
              {invertible
                ? `Area is scaled by ${formatNumber(Math.abs(determinant), 2)}.`
                : "The determinant is near zero, so the matrix squashes the plane and has no inverse."}
            </p>
          </>
        ),
        warning: invertible ? null : "The determinant is near zero, so the inverse does not exist.",
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          A determinant of 2 doubles every area. A determinant of zero crushes
          the plane onto a line, so two different inputs can land on the same
          output and no inverse can separate them.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          Inverses undo a transformation and solve matrix equations. They are
          used to decode images, fit models and control robots.
        </p>
      </>
    }
  />
);
