import { CurveLesson } from "../../components/curve-lesson.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const ArithmeticSequences = () => (
  <CurveLesson
    title="Arithmetic sequences"
    intro="An arithmetic sequence starts at a first term and adds the same difference each step. Change the start, the difference and the number of terms and watch the pattern and its sum."
    level="grade-10"
    strand="sequences"
    params={[
      { key: "a", label: "First term a", min: -10, max: 10, step: 0.1, initial: 2 },
      { key: "d", label: "Difference d", min: -5, max: 5, step: 0.1, initial: 3 },
      { key: "n", label: "Number of terms n", min: 1, max: 20, step: 1, initial: 8, decimals: 0 },
    ]}
    build={({ a, d, n }) => {
      const count = Math.round(n);
      const terms = Array.from({ length: count }, (_, index) => a + index * d);
      const last = terms[count - 1];
      const sum = (count / 2) * (a + last);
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
        plotTitle: "The first terms of the sequence",
        caption: "Blue dots are the terms. Green stems drop to the zero line, so the even spacing shows the fixed difference.",
        plotLabel: `An arithmetic sequence starting at ${formatNumber(a, 1)} with difference ${formatNumber(d, 1)}. The ${count}th term is ${formatNumber(last, 2)} and the sum is ${formatNumber(sum, 2)}.`,
        rows: [
          { label: "First term a", value: formatNumber(a, 1) },
          { label: "Difference d", value: formatNumber(d, 1) },
          { label: "nth term", value: formatNumber(last, 2) },
          { label: "Sum of n terms", value: formatNumber(sum, 2) },
        ],
        steps: (
          <>
            <p className="break-words">
              Terms: {terms.map((term) => formatNumber(term, 1)).join(", ")}
            </p>
            <p className="break-words">
              nth term = a + (n - 1) d = {formatNumber(a, 1)} + ({formatNumber(count - 1, 0)}) x {formatNumber(d, 1)} = {formatNumber(last, 2)}
            </p>
            <p className="break-words">
              Sum = n / 2 x (first + last) = {formatNumber(count, 0)} / 2 x ({formatNumber(a, 1)} + {formatNumber(last, 2)}) = {formatNumber(sum, 2)}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          An arithmetic sequence has a constant difference. Depositing the same
          amount each month and stacking evenly spaced rows both follow this
          pattern.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          The sum formula pairs the first and last term. Every pair adds to the
          same total, which turns a long addition into one multiplication.
        </p>
      </>
    }
  />
);
