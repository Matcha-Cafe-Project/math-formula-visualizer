import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const GeometricSequences = () => (
  <CurveLesson
    title="Geometric sequences and series"
    intro="A geometric sequence multiplies by the same ratio at every step. Change the first term, the ratio and the number of terms and watch the terms and the running sum."
    level="grade-11"
    strand="sequences"
    params={[
      { key: "a", label: "First term a", min: -10, max: 10, step: 0.1, initial: 2 },
      { key: "r", label: "Ratio r", min: -2, max: 2, step: 0.1, initial: 1.5 },
      {
        key: "n",
        label: "Number of terms n",
        min: 1,
        max: 15,
        step: 1,
        initial: 6,
        decimals: 0,
        unit: "terms",
      },
    ]}
    build={({ a, r, n }) => {
      const count = Math.round(n);
      const terms = Array.from({ length: count }, (_, index) => a * r ** index);
      const last = terms[count - 1];
      const sum = Math.abs(r - 1) < 1e-9 ? a * count : (a * (1 - r ** count)) / (1 - r);
      const infinite = Math.abs(r) < 1 ? a / (1 - r) : null;
      const cap = Math.max(20, Math.abs(a) * 20);
      const yMin = Math.max(Math.min(0, ...terms) - 2, -cap);
      const yMax = Math.min(Math.max(0, ...terms) + 2, cap);
      return {
        xMin: 0,
        xMax: Math.max(count + 1, 5),
        yMin,
        yMax,
        xStep: 1,
        xLabel: "Term number n",
        yLabel: "Term value",
        extra: ({ toX, toY }) => (
          <>
            {terms.map((term, index) => (
              <g key={index}>
                <line
                  x1={toX(index + 1)}
                  y1={toY(0)}
                  x2={toX(index + 1)}
                  y2={toY(term)}
                  stroke={DIAGRAM_COLORS.b}
                  strokeWidth={1.5}
                  strokeOpacity={0.7}
                />
                <circle cx={toX(index + 1)} cy={toY(term)} r={4} fill={DIAGRAM_COLORS.a} />
              </g>
            ))}
          </>
        ),
        plotTitle: "The first terms of the geometric sequence",
        caption:
          "Blue dots are the terms. Green stems join each term to zero. Terms beyond the chart edge are clipped at extreme ratios.",
        plotLabel: `A geometric sequence starting at ${formatNumber(a, 1)} with ratio ${formatNumber(r, 1)}. Term ${count} is ${formatNumber(last, 2)} and the sum is ${formatNumber(sum, 2)}.`,
        rows: [
          { label: "First term a", value: formatNumber(a, 1) },
          { label: "Ratio r", value: formatNumber(r, 1) },
          { label: "nth term", value: formatNumber(last, 2) },
          { label: "Sum of n terms", value: formatNumber(sum, 2) },
          { label: "Infinite sum", value: infinite === null ? "does not settle" : formatNumber(infinite, 2) },
        ],
        steps: (
          <>
            <p className="break-words">
              Terms: {terms.map((term) => formatNumber(term, 1)).join(", ")}
            </p>
            <p className="break-words">
              nth term = a r^(n - 1) = {formatNumber(a, 1)} x {formatNumber(r, 1)}^{formatNumber(count - 1, 0)} = {formatNumber(last, 2)}
            </p>
            <p className="break-words">
              {Math.abs(r - 1) < 1e-9
                ? `Sum = a x n = ${formatNumber(a, 1)} x ${formatNumber(count, 0)} = ${formatNumber(sum, 2)}`
                : `Sum = a (1 - r^n) / (1 - r) = ${formatNumber(sum, 2)}`}
            </p>
          </>
        ),
        warning:
          Math.abs(r) >= 1
            ? "The ratio is 1 or larger in size, so an infinite series would not settle."
            : "The ratio is smaller than 1 in size, so an infinite series settles on a finite sum.",
      };
    }}
    explanation={
      <LessonExplanation
        intro="A geometric sequence multiplies by the same ratio r at every step, so each term is r times the one before. The sum formula shows why a ratio below 1 gives a finite total while larger ratios run away."
        example={
          <>
            <p>
              Start at 2 with a ratio of 1.5. The first six terms are 2, 3,
              4.5, 6.75, 10.125 and 15.1875.
            </p>
            <p>
              The sixth term is 2 x 1.5⁵ = 15.1875. The sum of the six terms
              is 2 x (1 - 1.5⁶) / (1 - 1.5) = 41.5625.
            </p>
          </>
        }
        formula="a_n = a r^{n-1} \qquad S_n = \frac{a(1-r^n)}{1-r},\ r \neq 1 \qquad S = \frac{a}{1-r},\ |r| < 1"
        tryThis={[
          "Keep the first term at 2, set the ratio to 0.5 and the terms to 8. Each term is half the one before, so the sum creeps toward 4.",
          "Set the ratio to 1. Every term equals the first term, the dots form a flat line, and the sum becomes the number of terms times the first term.",
          "Set the ratio to -1.5 with 5 terms. The signs alternate, the dots jump above and below zero, and the infinite sum does not settle.",
        ]}
      />
    }
  />
);
