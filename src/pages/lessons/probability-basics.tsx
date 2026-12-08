import { CurveLesson } from "../../components/curve-lesson.tsx";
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
      { key: "n", label: "Trials n", min: 1, max: 200, step: 1, initial: 50, decimals: 0 },
    ]}
    build={({ p, n }) => {
      const trials = Math.round(n);
      const hits = simulate(p, trials);
      const observed = hits / trials;
      const expected = p * trials;
      const top = Math.max(expected, hits, 1) * 1.2;
      return {
        xMin: 0,
        xMax: 2.4,
        yMin: 0,
        yMax: top,
        xStep: 0.5,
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
              {bar(0.4, 1.0, expected, DIAGRAM_COLORS.a)}
              {bar(1.4, 2.0, hits, DIAGRAM_COLORS.b)}
              <circle cx={toX(0.7)} cy={toY(expected)} r={4} fill={DIAGRAM_COLORS.c} />
              <circle cx={toX(1.7)} cy={toY(hits)} r={4} fill={DIAGRAM_COLORS.c} />
            </>
          );
        },
        plotTitle: "Expected count and observed count",
        caption: "Blue is the expected number of hits. Green is what actually happened in the simulated trials. Purple dots mark the tops.",
        plotLabel: `For ${trials} trials with probability ${formatNumber(p, 2)}, the expected count is ${formatNumber(expected, 2)} and the observed count is ${hits}.`,
        rows: [
          { label: "Probability p", value: formatNumber(p, 2) },
          { label: "Trials n", value: formatNumber(trials, 0) },
          { label: "Expected count", value: formatNumber(expected, 2) },
          { label: "Observed hits", value: formatNumber(hits, 0) },
          { label: "Relative frequency", value: formatNumber(observed, 2) },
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
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          Probability is a number from 0 to 1. An event with probability 0 never
          happens, and an event with probability 1 always happens. The observed
          relative frequency is the share that happened in your run.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          Short runs can be far from the expected share. More trials give a
          steadier estimate, which is why surveys and quality checks use large
          samples.
        </p>
      </>
    }
  />
);
