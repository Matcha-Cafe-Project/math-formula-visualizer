import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const direction = (a: number, b: number, lambda: number) => {
  let x = b;
  let y = lambda - a;
  if (Math.abs(b) < 1e-9) {
    if (Math.abs(lambda - a) < 1e-9) {
      x = 1;
      y = 0;
    } else {
      x = 0;
      y = 1;
    }
  }
  const length = Math.hypot(x, y);
  if (length < 1e-9) return { x: 1, y: 0 };
  return { x: (x / length) * 1.7, y: (y / length) * 1.7 };
};

export const MatrixDiagonalisation = () => (
  <CurveLesson
    title="Matrix diagonalisation"
    intro="A symmetric matrix stretches along two perpendicular directions. Writing it in those directions turns it into a diagonal matrix of pure stretches."
    level="uni-3"
    strand="linear-algebra"
    params={[
      { key: "a", label: "Top entry a", min: -2, max: 2, step: 0.1, initial: 1 },
      { key: "b", label: "Off-diagonal b", min: -2, max: 2, step: 0.1, initial: 1 },
      { key: "d", label: "Bottom entry d", min: -2, max: 2, step: 0.1, initial: 2 },
    ]}
    build={({ a, b, d }) => {
      const trace = a + d;
      const determinant = a * d - b * b;
      const root = Math.sqrt(Math.max(0, (trace * trace) / 4 - determinant));
      const lambda1 = trace / 2 + root;
      const lambda2 = trace / 2 - root;
      const v1 = direction(a, b, lambda1);
      const v2 = direction(a, b, lambda2);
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
            <line x1={toX(-v1.x)} y1={toY(-v1.y)} x2={toX(v1.x)} y2={toY(v1.y)} stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
            <line x1={toX(-v2.x)} y1={toY(-v2.y)} x2={toX(v2.x)} y2={toY(v2.y)} stroke={DIAGRAM_COLORS.b} strokeWidth={2.5} />
            <circle cx={toX(0)} cy={toY(0)} r={4} fill={DIAGRAM_COLORS.c} />
          </>
        ),
        plotTitle: "The two stretch directions",
        caption: "Blue and green lines are the eigenvector axes. Along each axis the matrix acts like a plain scale factor.",
        plotLabel: `A symmetric matrix with entries ${formatNumber(a, 1)}, ${formatNumber(b, 1)} and ${formatNumber(d, 1)}. Its eigenvalues are ${formatNumber(lambda1, 2)} and ${formatNumber(lambda2, 2)}.`,
        rows: [
          { label: "Trace", value: formatNumber(trace, 2) },
          { label: "Determinant", value: formatNumber(determinant, 2) },
          { label: "Eigenvalue 1", value: formatNumber(lambda1, 2) },
          { label: "Eigenvalue 2", value: formatNumber(lambda2, 2) },
          { label: "Diagonal form", value: `diag(${formatNumber(lambda1, 2)}, ${formatNumber(lambda2, 2)})` },
        ],
        steps: (
          <>
            <p className="break-words">
              For a symmetric matrix the eigenvalues solve lambda² - trace x lambda + determinant = 0.
            </p>
            <p className="break-words">
              lambda = ({formatNumber(trace, 2)} ± sqrt({formatNumber(trace * trace - 4 * determinant, 2)})) / 2
            </p>
            <p className="break-words">
              = {formatNumber(lambda1, 2)} and {formatNumber(lambda2, 2)}
            </p>
            <p className="break-words">
              In the eigenvector basis the matrix is diag({formatNumber(lambda1, 2)}, {formatNumber(lambda2, 2)}): two independent stretches.
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="A symmetric matrix stretches along two perpendicular directions. In those directions the matrix only scales vectors, so it becomes a diagonal matrix."
        example={
          <>
            <p>
              Take a = 2, b = 1 and d = 2. The trace is 4 and the determinant
              is 3, so the eigenvalues solve lambda² - 4 lambda + 3 = 0 and
              equal 3 and 1.
            </p>
            <p>
              The eigenvector for 3 is (1, 1) and the eigenvector for 1 is
              (1, -1). In that basis the matrix is diag(3, 1), so powers of the
              matrix are easy to compute.
            </p>
          </>
        }
        formula="A = PDP^{-1},\qquad D = \begin{pmatrix}\lambda_1 & 0 \\ 0 & \lambda_2\end{pmatrix}"
        tryThis={[
          "Set a = 2, b = 1 and d = 2. The eigenvalues are 3.00 and 1.00, and the blue and green lines meet at right angles.",
          "Set b = 0 with a = 3 and d = 1. The matrix is already diagonal, so the lines lie on the x and y axes.",
          "Set a = 1, b = 0 and d = 1. Both eigenvalues become 1.00, the diagonal form is diag(1.00, 1.00), and the two lines overlap because every direction is an eigenvector.",
        ]}
      />
    }
  />
);
