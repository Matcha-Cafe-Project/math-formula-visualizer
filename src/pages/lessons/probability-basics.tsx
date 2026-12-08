import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const simulate = (probability: number, trials: number) => {
  let state = Math.round(probability * 1000) + trials * 7919 + 17;
  const next = () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
  let hits = 0;
  for (let index = 0; index < trials; index += 1) {
    if (next() < probability) hits += 1;
  }
  return hits;
};

export const ProbabilityBasics = () => (
  <CurveLesson
    title="Probability and relative frequency"
    intro="A probability gives the long-run share of times an event happens. Run more trials and watch the observed share approach the expected share."
    level="grade-10"
    strand="statistics"
    params={[
      { key: "p", label: "Probability p", min: 0, max: 1, step: 0.05, initial: 0.5, decimals: 2 },
      { key: "n", label: "Trials n", min: 1, max: 200, step: 1, initial: 50, decimals: 0, unit: "trials" },
    ]}
    build={({ p, n }) => {
      const trials = Math.max(1, Math.round(n));
      const hits = simulate(p, trials);
      const observed = hits / trials;
      const expected = p * trials;
      const top = Math.max(expected, hits, 1) * 1.2;
      return {
        xMin: 0,
        xMax: 2,
        yMin: 0,
        yMax: top,
        xStep: 1,
        xLabel: "Expected vs observed",
        yLabel: "Hits (count)",
        extra: ({ toX, toY }) => {
          const bar = (left: number, right: number, value: number, color: string) => (
            <rect
              x={toX(left)}
              y={toY(value)}
              width={toX(right) - toX(left)}
              height={toY(0) - toY(value)}
              fill={color}
              fillOpacity={0.75}
            />
          );
          return (
            <>
              {bar(0.2, 0.8, expected, DIAGRAM_COLORS.a)}
              {bar(1.2, 1.8, hits, DIAGRAM_COLORS.b)}
              <circle cx={toX(0.5)} cy={toY(expected)} r={4} fill={DIAGRAM_COLORS.c} />
              <circle cx={toX(1.5)} cy={toY(hits)} r={4} fill={DIAGRAM_COLORS.c} />
            </>
          );
        },
        plotTitle: "Expected count and observed count",
        caption: "Blue is the expected number of hits. Green is what happened in the simulated trials. Purple dots mark the tops.",
        plotLabel: `For ${trials} trials with probability ${formatNumber(p, 2)}, the expected count is ${formatNumber(expected, 2)} and the observed count is ${hits}.`,
        rows: [
          { label: "Probability p", value: formatNumber(p, 2) },
          { label: "Trials n", value: formatNumber(trials, 0) },
          { label: "Expected count", value: formatNumber(expected, 2) },
          { label: "Observed hits", value: formatNumber(hits, 0) },
          { label: "Relative frequency", value: formatNumber(observed, 2) },
          { label: "Difference from p", value: formatNumber(observed - p, 2) },
        ],
        steps: (
          <>
            <p className="break-words">
              Expected = n x p = {formatNumber(trials, 0)} x {formatNumber(p, 2)} = {formatNumber(expected, 2)}
            </p>
            <p className="break-words">
              Relative frequency = hits / n = {formatNumber(hits, 0)} / {formatNumber(trials, 0)} = {formatNumber(observed, 2)}
            </p>
            <p className="break-words">
              As n grows, the relative frequency usually moves closer to p.
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="Probability is a number from 0 to 1. The observed relative frequency is the share that happened in your run."
        example={
          <>
            <p>
              Toss a coin 50 times with a head chance of 0.5. The expected
              number of heads is 25, and one run might record 23 heads, a
              relative frequency of 0.46.
            </p>
            <p>
              Run 200 tosses instead. The expected count is 100 and the relative
              frequency usually lands nearer 0.50 because the same spread looks
              smaller against a larger count.
            </p>
          </>
        }
        formula="\frac{\text{hits}}{n} \approx p \quad \text{as } n \to \infty"
        tryThis={[
          "Set the probability to 0.5 and the trials to 10. The observed share can sit far from 0.50 because the run is short.",
          "Keep the probability at 0.5 and raise the trials to 200. The green bar usually moves closer to the blue bar.",
          "Set the probability to 0.9. The expected count becomes 0.9 times n, and the observed hits stay just below the trial count.",
        ]}
      />
    }
  />
);
