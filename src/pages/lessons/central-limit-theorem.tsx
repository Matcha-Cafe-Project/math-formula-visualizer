import { CurveLesson } from "../../components/curve-lesson.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const buildMeans = (size: number, samples: number) => {
  let state = 20240607;
  const next = () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
  const means: number[] = [];
  for (let sample = 0; sample < samples; sample += 1) {
    let total = 0;
    for (let draw = 0; draw < size; draw += 1) total += next();
    means.push(total / size);
  }
  return means;
};

export const CentralLimitTheorem = () => (
  <CurveLesson
    title="Central limit theorem"
    intro="Averages of many independent values pile up around a bell shape. Increase the sample size and watch the histogram of averages narrow and smooth out."
    level="uni-3"
    strand="statistics"
    params={[
      { key: "size", label: "Sample size n", min: 1, max: 50, step: 1, initial: 4, decimals: 0 },
      { key: "samples", label: "Number of samples", min: 50, max: 1000, step: 50, initial: 300, decimals: 0 },
    ]}
    build={({ size, samples }) => {
      const count = Math.round(size);
      const runs = Math.round(samples);
      const means = buildMeans(count, runs);
      const bins = 24;
      const width = 1 / bins;
      const counts = Array.from({ length: bins }, () => 0);
      for (const mean of means) {
        const index = Math.min(bins - 1, Math.max(0, Math.floor(mean / width)));
        counts[index] += 1;
      }
      const peak = Math.max(...counts, 1);
      const standardError = 1 / Math.sqrt(12 * count);
      const observed = means.reduce((total, mean) => total + mean, 0) / runs;
      const pdf = (x: number) =>
        (runs * width) / (standardError * Math.sqrt(2 * Math.PI)) *
        Math.exp(-0.5 * ((x - 0.5) / standardError) ** 2);
      return {
        xMin: 0,
        xMax: 1,
        yMin: 0,
        yMax: peak * 1.2,
        xStep: 0.2,
        curves: [{ fn: pdf, color: DIAGRAM_COLORS.c, dashed: true, width: 2 }],
        extra: ({ toX, toY }) => (
          <>
            {counts.map((value, index) => (
              <rect
                key={index}
                x={toX(index * width)}
                y={toY(value)}
                width={toX((index + 1) * width) - toX(index * width)}
                height={toY(0) - toY(value)}
                fill={DIAGRAM_COLORS.a}
                fillOpacity={0.7}
              />
            ))}
          </>
        ),
        plotTitle: "The histogram of sample means",
        caption: "Blue bars count the sample means. The purple dashed curve is the normal shape the theorem predicts.",
        plotLabel: `A histogram of ${runs} sample means, each from ${count} values. The mean of the means is ${formatNumber(observed, 2)} and the standard error is ${formatNumber(standardError, 2)}.`,
        rows: [
          { label: "Sample size n", value: formatNumber(count, 0) },
          { label: "Samples", value: formatNumber(runs, 0) },
          { label: "Mean of means", value: formatNumber(observed, 2) },
          { label: "Standard error", value: formatNumber(standardError, 3) },
          { label: "Predicted centre", value: "0.50" },
        ],
        steps: (
          <>
            <p className="break-words">Each sample is the average of n values from 0 to 1.</p>
            <p className="break-words">
              Standard error = sigma / sqrt(n) = (1 / sqrt(12)) / sqrt(n) = {formatNumber(standardError, 3)}
            </p>
            <p className="break-words">
              The mean of many sample means stays near 0.5, and the spread shrinks as n grows.
            </p>
            <p className="break-words">
              With larger n the histogram looks more like a normal curve, even though each value is not normal.
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          The central limit theorem says averages of many independent values
          tend toward a normal distribution. The original values can be flat,
          skewed or lumpy.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          This is why polls report a margin of error and why measurement errors
          look bell-shaped. The spread of averages shrinks with the square root
          of the sample size.
        </p>
      </>
    }
  />
);
