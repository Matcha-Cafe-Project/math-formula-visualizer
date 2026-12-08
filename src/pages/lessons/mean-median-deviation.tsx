import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ResetButton } from "../../components/reset-button.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const INITIAL_VALUES = [4, 8, 12, 16, 20];

const snapToStep = (value: number, min: number, max: number, step: number) => {
  const clamped = Math.min(max, Math.max(min, value));
  const snapped = Math.round((clamped - min) / step) * step + min;
  return Number(snapped.toFixed(6));
};

export const MeanMedianDeviation = () => {
  const [values, setValues] = useState<number[]>(() => [...INITIAL_VALUES]);

  const count = values.length;
  const sum = values.reduce((total, value) => total + value, 0);
  const mean = sum / count;
  const sorted = [...values].sort((left, right) => left - right);
  const median =
    count % 2 === 1
      ? sorted[(count - 1) / 2]
      : (sorted[count / 2 - 1] + sorted[count / 2]) / 2;
  const squared = values.reduce(
    (total, value) => total + (value - mean) ** 2,
    0,
  );
  const variance = squared / count;
  const deviation = Math.sqrt(variance);
  const sampleDeviation = count > 1 ? Math.sqrt(squared / (count - 1)) : 0;
  const minimum = Math.min(...values);
  const maximum = Math.max(...values);
  const range = maximum - minimum;

  const updateValue = (index: number, next: number) => {
    const bounded = snapToStep(next, 0, 20, 0.1);
    setValues((current) =>
      current.map((value, position) => (position === index ? bounded : value)),
    );
  };

  const reset = () => setValues([...INITIAL_VALUES]);

  const meanLabelY = Math.min(19, Math.max(1, mean));
  const medianLabelY = Math.min(19, Math.max(1, median));

  return (
    <LessonPage
      title="Mean, median and standard deviation"
      intro="Five values give one picture of the centre and one of the spread. Move any value and watch the mean, the median and the standard deviation respond."
      level="grade-11"
      strand="statistics"
      plot={
        <PlotCard
          title="Five values with their centre"
          caption="Blue bars are the values. The blue line is the mean, the green dashed line is the median, and the purple dot marks the mean."
          xMin={0}
          xMax={6}
          yMin={-2}
          yMax={22}
          xStep={1}
          yStep={5}
          xLabel="Position in list"
          yLabel="Value"
          label={`Five bars with values ${values.map((value) => formatNumber(value, 1)).join(", ")}. The mean is ${formatNumber(mean, 2)}, the median is ${formatNumber(median, 2)}, and the population standard deviation is ${formatNumber(deviation, 2)}.`}
        >
          {({ toX, toY }) => (
            <>
              {values.map((value, index) => {
                const center = index + 1;
                const left = toX(center - 0.32);
                const right = toX(center + 0.32);
                return (
                  <g key={index}>
                    <rect
                      x={left}
                      y={toY(value)}
                      width={right - left}
                      height={toY(0) - toY(value)}
                      fill={DIAGRAM_COLORS.a}
                      fillOpacity={0.35}
                    />
                  </g>
                );
              })}
              <line
                x1={toX(0)}
                y1={toY(mean)}
                x2={toX(6)}
                y2={toY(mean)}
                stroke={DIAGRAM_COLORS.a}
                strokeWidth={2}
              />
              <line
                x1={toX(0)}
                y1={toY(median)}
                x2={toX(6)}
                y2={toY(median)}
                stroke={DIAGRAM_COLORS.b}
                strokeWidth={2}
                strokeDasharray="6 4"
              />
              <text
                x={toX(0.15)}
                y={toY(meanLabelY) - 6}
                fill={DIAGRAM_COLORS.a}
                fontSize={12}
                textAnchor="start"
              >
                mean = {formatNumber(mean, 2)}
              </text>
              <text
                x={toX(5.85)}
                y={toY(medianLabelY) + 15}
                fill={DIAGRAM_COLORS.b}
                fontSize={12}
                textAnchor="end"
              >
                median = {formatNumber(median, 2)}
              </text>
              <circle
                cx={toX(5.75)}
                cy={toY(mean)}
                r={5}
                fill={DIAGRAM_COLORS.c}
              />
            </>
          )}
        </PlotCard>
      }
      working={
        <>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
            <dt className="text-muted-foreground">Sum</dt>
            <dd className="text-right tabular-nums">{formatNumber(sum, 2)}</dd>
            <dt className="text-muted-foreground">Mean</dt>
            <dd className="text-right tabular-nums">{formatNumber(mean, 2)}</dd>
            <dt className="text-muted-foreground">Median</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(median, 2)}
            </dd>
            <dt className="text-muted-foreground">
              Population standard deviation
            </dt>
            <dd className="text-right tabular-nums">
              {formatNumber(deviation, 2)}
            </dd>
            <dt className="text-muted-foreground">
              Sample standard deviation
            </dt>
            <dd className="text-right tabular-nums">
              {formatNumber(sampleDeviation, 2)}
            </dd>
            <dt className="text-muted-foreground">Sum of squared deviations</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(squared, 2)}
            </dd>
            <dt className="text-muted-foreground">Range</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(range, 2)}
            </dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              Values in the order entered:{" "}
              {values.map((value) => formatNumber(value, 1)).join(", ")}
            </p>
            <p className="break-words">
              Sorted values:{" "}
              {sorted.map((value) => formatNumber(value, 1)).join(", ")}
            </p>
            <p className="break-words">
              Mean = {formatNumber(sum, 2)} / {count} ={" "}
              {formatNumber(mean, 2)}
            </p>
            <p className="break-words">
              Median = middle of the sorted values = {formatNumber(median, 2)}
            </p>
            <p className="break-words">
              Population deviation = √({formatNumber(squared, 2)} / {count}) ={" "}
              {formatNumber(deviation, 2)}
            </p>
            <p className="break-words">
              Sample deviation = √({formatNumber(squared, 2)} / {count - 1}) ={" "}
              {formatNumber(sampleDeviation, 2)}
            </p>
            <p className="break-words">
              Range = {formatNumber(maximum, 1)} − {formatNumber(minimum, 1)} ={" "}
              {formatNumber(range, 2)}
            </p>
          </div>
        </>
      }
      controls={
        <>
          {values.map((value, index) => (
            <ValueControl
              key={index}
              label={`Value ${index + 1}`}
              value={value}
              min={0}
              max={20}
              step={0.1}
              onChange={(next) => updateValue(index, next)}
            />
          ))}
          <ResetButton onClick={reset} />
        </>
      }
      explanation={
        <LessonExplanation
          intro="The mean and the median both describe the centre of the data. The mean adds every value and divides by the count, while the median is the middle value after sorting."
          example={
            <>
              <p>
                Take the five values 4, 8, 12, 16 and 20. The sum is 60, so the
                mean is 12. The sorted values have 12 in the middle, so the
                median is also 12.
              </p>
              <p>
                The squared deviations are 64, 16, 0, 16 and 64, which sum to
                160. Dividing by 5 gives a variance of 32, so the population
                standard deviation is about 5.66.
              </p>
            </>
          }
          formula="\sigma=\sqrt{\frac{1}{n}\sum_{i=1}^{n}(x_i-\bar{x})^2}"
          tryThis={[
            "Set Value 1 to 0 and leave the rest. The mean falls, the median stays at 12, and both standard deviations grow.",
            "Set Value 5 to 8. The sorted list becomes 4, 8, 8, 12, 16, so the median drops to 8 while the mean changes less.",
            "Set all five values to 10. Every deviation is 0, so both standard deviations are 0 and the mean and median lines overlap.",
          ]}
        />
      }
    />
  );
};
