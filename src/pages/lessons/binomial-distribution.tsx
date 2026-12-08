import { CurveLesson } from "../../components/curve-lesson.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const choose = (n: number, k: number) => {
  let result = 1;
  for (let index = 1; index <= k; index += 1) {
    result = (result * (n - k + index)) / index;
  }
  return result;
};

export const BinomialDistribution = () => (
  <CurveLesson
    title="Binomial distribution"
    intro="A binomial model counts successes in a fixed number of independent trials. Change the trial count and the success chance and watch the probability bars move."
    level="grade-12"
    strand="statistics"
    params={[
      { key: "n", label: "Trials n", min: 1, max: 20, step: 1, initial: 10, decimals: 0 },
      { key: "p", label: "Success chance p", min: 0.05, max: 0.95, step: 0.05, initial: 0.5, decimals: 2 },
    ]}
    build={({ n, p }) => {
      const trials = Math.round(n);
      const probabilities = Array.from({ length: trials + 1 }, (_, k) => choose(trials, k) * p ** k * (1 - p) ** (trials - k));
      const peak = Math.max(...probabilities);
      const mean = trials * p;
      const deviation = Math.sqrt(trials * p * (1 - p));
      const atMean = probabilities[Math.round(mean)];
      return {
        xMin: -1,
        xMax: trials + 1,
        yMin: 0,
        yMax: peak * 1.2,
        xStep: 1,
        extra: ({ toX, toY }) => (
          <>
            {probabilities.map((value, k) => {
              const left = toX(k - 0.35);
              const right = toX(k + 0.35);
              return (
                <rect
                  key={k}
                  x={left}
                  y={toY(value)}
                  width={right - left}
                  height={toY(0) - toY(value)}
                  fill={k === Math.round(mean) ? DIAGRAM_COLORS.c : DIAGRAM_COLORS.a}
                  fillOpacity={0.75}
                />
              );
            })}
          </>
        ),
        plotTitle: "Probability of each number of successes",
        caption: "Blue bars are the probability of each count. The purple bar marks the nearest whole number to the mean.",
        plotLabel: `A binomial distribution with ${trials} trials and success chance ${formatNumber(p, 2)}. The mean is ${formatNumber(mean, 2)}.`,
        rows: [
          { label: "Trials n", value: formatNumber(trials, 0) },
          { label: "Success chance p", value: formatNumber(p, 2) },
          { label: "Mean n p", value: formatNumber(mean, 2) },
          { label: "Standard deviation", value: formatNumber(deviation, 2) },
          { label: "P(X = mean)", value: formatNumber(Number.isFinite(atMean) ? atMean : 0, 2) },
        ],
        steps: (
          <>
            <p className="break-words">
              P(X = k) = C(n, k) p^k (1 - p)^(n - k)
            </p>
            <p className="break-words">
              Mean = n p = {formatNumber(trials, 0)} x {formatNumber(p, 2)} = {formatNumber(mean, 2)}
            </p>
            <p className="break-words">
              Standard deviation = sqrt(n p (1 - p)) = {formatNumber(deviation, 2)}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          A binomial model needs a fixed number of trials, two outcomes, and the
          same success chance each time. It counts how many trials succeed.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          It models quality checks, free-throw shots and survey responses. The
          mean says the expected count, and the spread says how much that count
          moves.
        </p>
      </>
    }
  />
);
