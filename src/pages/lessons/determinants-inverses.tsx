import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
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
      const invertible = Math.abs(determinant) > 1e-9;
      const image = [
        { x: 0, y: 0 },
        { x: a, y: c },
        { x: a + b, y: c + d },
        { x: b, y: d },
      ];
      return {
        xMin: -5,
        xMax: 5,
        yMin: -5,
        yMax: 5,
        xStep: 1,
        yStep: 1,
        xLabel: "x",
        yLabel: "y",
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
                : "The determinant is zero, so the matrix has no inverse."}
            </p>
          </>
        ),
        warning: invertible
          ? null
          : "The determinant is zero, so the matrix squashes the plane onto a line and has no inverse.",
      };
    }}
    explanation={
      <LessonExplanation
        intro="The determinant of a 2 by 2 matrix measures how much the matrix scales area. When the determinant is not zero, the matrix also has an inverse."
        example={
          <>
            <p>
              Take the matrix with a = 1, b = 0.5, c = 0 and d = 1. The
              determinant is 1 x 1 - 0.5 x 0 = 1, so the inverse exists and is
              [1, -0.5; 0, 1].
            </p>
            <p>
              Now set d = 0 and keep a = 1, b = 0.5, c = 0. The determinant
              becomes 0, the image collapses onto a line, and there is no
              inverse.
            </p>
          </>
        }
        formula="\det(A) = ad - bc,\qquad A^{-1} = \frac{1}{\det(A)}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}"
        tryThis={[
          "Set b = 0 and c = 0 with a = 2 and d = 0.5. The determinant is 1.00, and the inverse swaps the diagonal entries to 0.50 and 2.00.",
          "Set all four entries to 1. The determinant is 0.00, the image is a line, and every inverse row shows none.",
          "Set a = 1, b = 0.5, c = 0 and d = 0.5. The determinant is 0.50, so areas halve and the inverse entries are 1.00, -1.00, 0.00 and 2.00.",
        ]}
      />
    }
  />
);
