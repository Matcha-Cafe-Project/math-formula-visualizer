import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation, MathInline } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const choose = (n: number, k: number) => {
  if (n < 0 || k < 0 || k > n) return 0;
  const limit = Math.min(k, n - k);
  let result = 1;
  for (let index = 1; index <= limit; index += 1) {
    result = (result * (n - limit + index)) / index;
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
      { key: "n", label: "Trials n", min: 1, max: 20, step: 1, initial: 10, decimals: 0, unit: "trials" },
      { key: "p", label: "Success chance p", min: 0.05, max: 0.95, step: 0.05, initial: 0.5, decimals: 2 },
    ]}
    build={({ n, p }) => {
      const trials = Math.round(n);
      const probabilities = Array.from({ length: trials + 1 }, (_, k) => {
        const value = choose(trials, k) * p ** k * (1 - p) ** (trials - k);
        return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0;
      });
      const peak = Math.max(...probabilities, 0);
      const mean = trials * p;
      const variance = trials * p * (1 - p);
      const deviation = Math.sqrt(variance);
      const nearestMean = Math.min(trials, Math.max(0, Math.round(mean)));
      const atMean = probabilities[nearestMean];
      return {
        xMin: -1,
        xMax: trials + 1,
        yMin: 0,
        yMax: Math.max(peak, 1e-6) * 1.2,
        xStep: 1,
        xLabel: "Number of successes k",
        yLabel: "Probability",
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
                  fill={k === nearestMean ? DIAGRAM_COLORS.c : DIAGRAM_COLORS.a}
                  fillOpacity={0.75}
                />
              );
            })}
          </>
        ),
        plotTitle: "Probability of each number of successes",
        caption: "Blue bars are the probability of each count. The purple bar marks the whole number nearest the mean.",
        plotLabel: `A binomial distribution with ${trials} trials and success chance ${formatNumber(p, 2)}. The mean is ${formatNumber(mean, 2)} and the standard deviation is ${formatNumber(deviation, 2)}.`,
        rows: [
          { label: "Trials n", value: formatNumber(trials, 0) },
          { label: "Success chance p", value: formatNumber(p, 2) },
          { label: "Expected count n p", value: formatNumber(mean, 2) },
          { label: "Variance n p (1 - p)", value: formatNumber(variance, 2) },
          { label: "Standard deviation", value: formatNumber(deviation, 2) },
          { label: "P(X = nearest mean)", value: formatNumber(atMean, 2) },
        ],
        steps: (
          <>
            <p className="break-words">
              <MathInline>{"P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}"}</MathInline>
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
      <LessonExplanation
        intro="A binomial distribution counts successes in a fixed number of independent trials. Every trial has the same chance of success."
        example={
          <>
            <p>
              With 10 trials and a success chance of 0.5, the mean count is 5
              and the standard deviation is 1.58. The chance of exactly 5
              successes is 0.246.
            </p>
            <p>
              With 10 trials and a success chance of 0.3, the mean falls to 3
              and the standard deviation to 1.45. The tallest bar sits at 3
              successes.
            </p>
          </>
        }
        formula="P(X = k) = \binom{n}{k} p^k (1 - p)^{n-k}"
        tryThis={[
          "Set the trials to 20 and the success chance to 0.5. The bars centre on 10 and stay symmetric.",
          "Set the success chance to 0.1 with 20 trials. The bars pile up at 0 and the expected count drops to 2.00.",
          "Set the trials to 10 and the success chance to 0.9. The purple bar moves to 9 and the shape mirrors the 0.1 case.",
        ]}
      />
    }
  />
);
