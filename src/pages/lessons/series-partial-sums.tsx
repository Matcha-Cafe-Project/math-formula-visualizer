import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const SeriesPartialSums = () => (
  <CurveLesson
    title="Series and partial sums"
    intro="A series adds the terms of a sequence. The partial sum after n terms shows whether the total settles or runs away. Change the terms and watch the running total."
    level="uni-1"
    strand="sequences"
    params={[
      { key: "a", label: "First term a", min: 0.1, max: 5, step: 0.1, initial: 2 },
      { key: "r", label: "Ratio r", min: -1, max: 1, step: 0.05, initial: 0.5, decimals: 2 },
      {
        key: "n",
        label: "Terms n",
        min: 1,
        max: 40,
        step: 1,
        initial: 10,
        decimals: 0,
        unit: "terms",
      },
    ]}
    build={({ a, r, n }) => {
      const count = Math.round(n);
      const terms = Array.from({ length: count }, (_, index) => a * r ** index);
      const sums: number[] = [];
      terms.reduce((total, term) => {
        const next = total + term;
        sums.push(next);
        return next;
      }, 0);
      const partial = sums[count - 1];
      const constant = Math.abs(r - 1) < 1e-9;
      const limit = Math.abs(r) < 1 ? a / (1 - r) : null;
      const lo = Math.min(...sums, limit ?? partial);
      const hi = Math.max(...sums, limit ?? partial);
      return {
        xMin: 0,
        xMax: Math.max(count, 5),
        yMin: Math.min(0, lo) - 1,
        yMax: hi + 1,
        xStep: 5,
        xLabel: "Term number n",
        yLabel: "Partial sum S_n",
        segments:
          limit === null
            ? []
            : [{ x1: 0, y1: limit, x2: Math.max(count, 5), y2: limit, color: DIAGRAM_COLORS.b, dashed: true }],
        extra: ({ toX, toY }) => (
          <>
            {sums.map((sum, index) => (
              <g key={index}>
                <line x1={toX(index + 1)} y1={toY(0)} x2={toX(index + 1)} y2={toY(sum)} stroke={DIAGRAM_COLORS.b} strokeWidth={1} strokeOpacity={0.5} />
                <circle cx={toX(index + 1)} cy={toY(sum)} r={3.5} fill={DIAGRAM_COLORS.a} />
              </g>
            ))}
            <circle cx={toX(count)} cy={toY(partial)} r={5} fill={DIAGRAM_COLORS.c} />
          </>
        ),
        plotTitle: "Partial sums after each term",
        caption:
          "Blue dots are the running sums, with green stems down to zero. Purple marks the latest sum. Green dashed is the limiting value when the ratio is smaller than 1 in size.",
        plotLabel: `A geometric series with first term ${formatNumber(a, 1)} and ratio ${formatNumber(r, 2)}. After ${count} terms the partial sum is ${formatNumber(partial, 2)}.`,
        rows: [
          { label: "First term a", value: formatNumber(a, 1) },
          { label: "Ratio r", value: formatNumber(r, 2) },
          { label: "Latest term", value: formatNumber(terms[count - 1], 2) },
          { label: "Partial sum", value: formatNumber(partial, 2) },
          { label: "Limit", value: limit === null ? "no finite limit" : formatNumber(limit, 2) },
          {
            label: "Limit minus partial",
            value: limit === null ? "not defined" : formatNumber(limit - partial, 2),
          },
        ],
        steps: (
          <>
            {constant ? (
              <>
                <p className="break-words">
                  With r = 1 every term equals a, so S(n) = a x n.
                </p>
                <p className="break-words">
                  S({formatNumber(count, 0)}) = {formatNumber(a, 1)} x {formatNumber(count, 0)} = {formatNumber(partial, 2)}
                </p>
                <p className="break-words">
                  The ratio is exactly 1, so the series does not settle.
                </p>
              </>
            ) : (
              <>
                <p className="break-words">Sum = a (1 - r^n) / (1 - r)</p>
                <p className="break-words">
                  S({formatNumber(count, 0)}) = {formatNumber(a, 1)} (1 - {formatNumber(r, 2)}^{formatNumber(count, 0)}) / (1 - {formatNumber(r, 2)}) = {formatNumber(partial, 2)}
                </p>
                <p className="break-words">
                  {limit === null ? "The ratio is at least 1 in size, so the series does not settle." : `As n grows, the sum approaches a / (1 - r) = ${formatNumber(limit, 2)}.`}
                </p>
              </>
            )}
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="A series adds the terms of a sequence, and a partial sum stops after a chosen number of terms. Watching those sums shows whether the total settles on a limit or keeps growing."
        example={
          <>
            <p>
              Start at 2 with a ratio of 0.5. The first four terms are 2, 1,
              0.5 and 0.25, and each new term is half the last.
            </p>
            <p>
              After 10 terms the partial sum is 2 x (1 - 0.5¹⁰) / (1 - 0.5) =
              3.996, and the limit is 2 / (1 - 0.5) = 4.
            </p>
          </>
        }
        formula="S_n = \sum_{k=0}^{n-1} a r^k = \frac{a(1-r^n)}{1-r},\ r \neq 1 \qquad S = \frac{a}{1-r},\ |r| < 1"
        tryThis={[
          "Keep the first term at 2, set the ratio to 0.5 and the terms to 40. The blue dots move toward the dashed limit at 4 and the gap shrinks.",
          "Keep the first term at 2, set the ratio to 0.95 and the terms to 40. The partial sum is still below the limit of 40, so the line takes many terms to arrive.",
          "Keep the first term at 2, set the ratio to -0.5 and the terms to 20. The running sums zigzag above and below the limit at 1.33 and settle as n grows.",
        ]}
      />
    }
  />
);
