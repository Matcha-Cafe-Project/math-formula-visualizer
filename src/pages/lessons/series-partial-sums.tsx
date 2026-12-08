import { CurveLesson } from "../../components/curve-lesson.tsx";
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
      { key: "n", label: "Terms n", min: 1, max: 40, step: 1, initial: 10, decimals: 0 },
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
      const limit = Math.abs(r) < 1 ? a / (1 - r) : null;
      const lo = Math.min(...sums, limit ?? partial);
      const hi = Math.max(...sums, limit ?? partial);
      return {
        xMin: 0,
        xMax: Math.max(count, 5),
        yMin: lo - 1,
        yMax: hi + 1,
        xStep: 5,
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
        caption: "Blue dots are the running sums. Purple marks the latest sum. Green dashed is the limiting value when the ratio is below 1.",
        plotLabel: `A geometric series with first term ${formatNumber(a, 1)} and ratio ${formatNumber(r, 2)}. After ${count} terms the partial sum is ${formatNumber(partial, 2)}.`,
        rows: [
          { label: "First term a", value: formatNumber(a, 1) },
          { label: "Ratio r", value: formatNumber(r, 2) },
          { label: "Latest term", value: formatNumber(terms[count - 1], 2) },
          { label: "Partial sum", value: formatNumber(partial, 2) },
          { label: "Limit", value: limit === null ? "no finite limit" : formatNumber(limit, 2) },
        ],
        steps: (
          <>
            <p className="break-words">Sum = a (1 - r^n) / (1 - r)</p>
            <p className="break-words">
              S({formatNumber(count, 0)}) = {formatNumber(a, 1)} (1 - {formatNumber(r, 2)}^{formatNumber(count, 0)}) / (1 - {formatNumber(r, 2)}) = {formatNumber(partial, 2)}
            </p>
            <p className="break-words">
              {limit === null ? "The ratio is at least 1 in size, so the series does not settle." : `As n grows, the sum approaches a / (1 - r) = ${formatNumber(limit, 2)}.`}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          A series is a sum of sequence terms. A partial sum stops after a set
          number of terms. If the partial sums approach a fixed value, the
          series converges.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          Geometric series explain repeating decimals and the value of a stream
          of payments. Convergence tells you whether the total stays finite.
        </p>
      </>
    }
  />
);
