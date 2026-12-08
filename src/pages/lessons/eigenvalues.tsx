import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const eigenvector = (a: number, b: number, c: number, d: number, lambda: number) => {
  let x = 1;
  let y = 0;
  if (Math.abs(b) > 1e-9) {
    x = b;
    y = lambda - a;
  } else if (Math.abs(c) > 1e-9) {
    x = lambda - d;
    y = c;
  } else if (Math.abs(lambda - d) < Math.abs(lambda - a)) {
    x = 0;
    y = 1;
  }
  const length = Math.hypot(x, y);
  if (length < 1e-9) return { x: 1, y: 0 };
  return { x: (x / length) * 1.6, y: (y / length) * 1.6 };
};

const arrowLine = (
  toX: (x: number) => number,
  toY: (y: number) => number,
  endX: number,
  endY: number,
  color: string,
) => (
  <line x1={toX(0)} y1={toY(0)} x2={toX(endX)} y2={toY(endY)} stroke={color} strokeWidth={2.5} />
);

export const Eigenvalues = () => (
  <CurveLesson
    title="Eigenvalues and eigenvectors"
    intro="An eigenvector is a direction a matrix stretches without turning. Its eigenvalue is the stretch factor. Change the matrix and watch those directions move."
    level="uni-2"
    strand="linear-algebra"
    params={[
      { key: "a", label: "Entry a", min: -2, max: 2, step: 0.1, initial: 1 },
      { key: "b", label: "Entry b", min: -2, max: 2, step: 0.1, initial: 0.5 },
      { key: "c", label: "Entry c", min: -2, max: 2, step: 0.1, initial: 0.5 },
      { key: "d", label: "Entry d", min: -2, max: 2, step: 0.1, initial: 2 },
    ]}
    build={({ a, b, c, d }) => {
      const trace = a + d;
      const determinant = a * d - b * c;
      const discriminant = trace * trace - 4 * determinant;
      const real = discriminant >= -1e-9;
      const root = Math.sqrt(Math.max(0, discriminant));
      const lambda1 = real ? (trace + root) / 2 : null;
      const lambda2 = real ? (trace - root) / 2 : null;
      const realPart = trace / 2;
      const imaginaryPart = real ? 0 : Math.sqrt(Math.max(0, -discriminant)) / 2;
      const vector1 = lambda1 === null ? null : eigenvector(a, b, c, d, lambda1);
      const vector2 = lambda2 === null ? null : eigenvector(a, b, c, d, lambda2);
      const eigenvalueSummary =
        lambda1 === null
          ? `${formatNumber(realPart, 2)} plus or minus ${formatNumber(imaginaryPart, 2)} i`
          : `${formatNumber(lambda1, 2)} and ${formatNumber(lambda2 ?? 0, 2)}`;
      return {
        xMin: -4,
        xMax: 4,
        yMin: -4,
        yMax: 4,
        xStep: 1,
        yStep: 1,
        xLabel: "x",
        yLabel: "y",
        extra: ({ toX, toY }) => (
          <>
            {vector1 && arrowLine(toX, toY, vector1.x, vector1.y, DIAGRAM_COLORS.a)}
            {vector2 && arrowLine(toX, toY, vector2.x, vector2.y, DIAGRAM_COLORS.b)}
            <circle cx={toX(0)} cy={toY(0)} r={4} fill={DIAGRAM_COLORS.c} />
          </>
        ),
        plotTitle: "The eigenvector directions",
        caption: "Blue and green arrows show the two eigenvector directions. A point on an arrow is only scaled when the matrix acts on it, not turned.",
        plotLabel: `A matrix with entries ${formatNumber(a, 1)}, ${formatNumber(b, 1)}, ${formatNumber(c, 1)} and ${formatNumber(d, 1)}. Its eigenvalues are ${eigenvalueSummary}.`,
        rows: [
          { label: "Trace", value: formatNumber(trace, 2) },
          { label: "Determinant", value: formatNumber(determinant, 2) },
          {
            label: "Eigenvalue 1",
            value:
              lambda1 === null
                ? `${formatNumber(realPart, 2)} + ${formatNumber(imaginaryPart, 2)} i`
                : formatNumber(lambda1, 2),
          },
          {
            label: "Eigenvalue 2",
            value:
              lambda2 === null
                ? `${formatNumber(realPart, 2)} - ${formatNumber(imaginaryPart, 2)} i`
                : formatNumber(lambda2, 2),
          },
        ],
        steps: (
          <>
            <p className="break-words">
              Solve det(A - lambda I) = lambda² - trace x lambda + determinant = 0
            </p>
            <p className="break-words">
              trace = {formatNumber(trace, 2)}, determinant = {formatNumber(determinant, 2)}, discriminant = {formatNumber(discriminant, 2)}
            </p>
            <p className="break-words">
              {real
                ? `lambda = (${formatNumber(trace, 2)} ± ${formatNumber(root, 2)}) / 2`
                : `The discriminant is negative. The eigenvalues are ${formatNumber(realPart, 2)} ± ${formatNumber(imaginaryPart, 2)} i, so the matrix includes a rotation.`}
            </p>
          </>
        ),
        warning: real
          ? null
          : "The eigenvalues are complex, so there are no real eigenvector directions to draw.",
      };
    }}
    explanation={
      <LessonExplanation
        intro="An eigenvector is a direction a matrix stretches without turning. Its eigenvalue is the factor by which the vector stretches."
        example={
          <>
            <p>
              Take a = 2, b = 1, c = 0 and d = 1. The trace is 3 and the
              determinant is 2, so the eigenvalues solve lambda² - 3 lambda + 2 = 0
              and equal 2 and 1.
            </p>
            <p>
              For lambda = 2 an eigenvector is (1, 0) because A sends it to
              (2, 0). For lambda = 1 an eigenvector is (1, -1) because A sends
              it to (1, -1).
            </p>
          </>
        }
        formula="A\mathbf{v} = \lambda\mathbf{v},\qquad \lambda^2 - \operatorname{tr}(A)\,\lambda + \det(A) = 0"
        tryThis={[
          "Set a = 2, b = 1, c = 0 and d = 1. The eigenvalues are 2.00 and 1.00, and the arrows point along (1, 0) and (1, -1).",
          "Set a = 1, b = 1, c = -1 and d = 1. The discriminant becomes negative, so the rows switch to complex eigenvalues and no arrows are drawn.",
          "Set a = 3, b = 0, c = 0 and d = 1. The matrix is diagonal, the eigenvalues are 3.00 and 1.00, and the eigenvectors line up with the x and y axes.",
        ]}
      />
    }
  />
);
