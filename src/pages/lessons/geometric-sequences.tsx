import { CurveLesson } from "../../components/curve-lesson.tsx";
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
      { key: "n", label: "Number of terms n", min: 1, max: 15, step: 1, initial: 6, decimals: 0 },
    ]}
    build={({ a, r, n }) => {
      const count = Math.round(n);
      const terms = Array.from({ length: count }, (_, index) => a * r ** index);
      const last = terms[count - 1];
      const sum = Math.abs(r - 1) < 1e-9 ? a * count : (a * (1 - r ** count)) / (1 - r);
      return {
        xMin: 0,
        xMax: Math.max(count + 1, 5),
        yMin: Math.min(0, ...terms) - 2,
        yMax: Math.max(0, ...terms) + 2,
        xStep: 1,
        yStep: 5,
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
        caption: "Blue dots are the terms. Green stems show how each term is scaled from zero.",
        plotLabel: `A geometric sequence starting at ${formatNumber(a, 1)} with ratio ${formatNumber(r, 1)}. The ${count}th term is ${formatNumber(last, 2)} and the sum is ${formatNumber(sum, 2)}.`,
        rows: [
          { label: "First term a", value: formatNumber(a, 1) },
          { label: "Ratio r", value: formatNumber(r, 1) },
          { label: "nth term", value: formatNumber(last, 2) },
          { label: "Sum of n terms", value: formatNumber(sum, 2) },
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
              Sum = a (1 - r^n) / (1 - r) = {formatNumber(sum, 2)}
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
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          A geometric sequence multiplies rather than adds. A ratio above 1
          grows, a ratio between 0 and 1 shrinks, and a negative ratio flips the
          sign on every step.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          Compound interest, depreciation and the size of a repeated zoom all
          follow a geometric pattern. When the ratio is below 1, the total sum
          stays finite.
        </p>
      </>
    }
  />
);
