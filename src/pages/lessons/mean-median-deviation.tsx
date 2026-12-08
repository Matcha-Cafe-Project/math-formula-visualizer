import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const INITIAL_VALUES = [4, 8, 12, 16, 20];

export const MeanMedianDeviation = () => {
  const [values, setValues] = useState(INITIAL_VALUES);

  const count = values.length;
  const sum = values.reduce((total, value) => total + value, 0);
  const mean = sum / count;
  const sorted = [...values].sort((left, right) => left - right);
  const median = sorted[Math.floor(count / 2)];
  const squared = values.reduce(
    (total, value) => total + (value - mean) ** 2,
    0,
  );
  const deviation = Math.sqrt(squared / count);
  const minimum = Math.min(...values);
  const maximum = Math.max(...values);
  const range = maximum - minimum;

  const updateValue = (index: number, next: number) => {
    setValues((current) =>
      current.map((value, position) => (position === index ? next : value)),
    );
  };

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
          label={`Five bars with values ${values.map((value) => formatNumber(value, 1)).join(", ")}. The mean is ${formatNumber(mean, 2)}, the median is ${formatNumber(median, 2)}, and the standard deviation is ${formatNumber(deviation, 2)}.`}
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
            <dt className="text-muted-foreground">Standard deviation</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(deviation, 2)}
            </dd>
            <dt className="text-muted-foreground">Range</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(range, 2)}
            </dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              Sorted values:{" "}
              {sorted
                .map((value) => formatNumber(value, 1))
                .join(", ")}
            </p>
            <p className="break-words">
              Mean = {formatNumber(sum, 2)} / {count} ={" "}
              {formatNumber(mean, 2)}
            </p>
            <p className="break-words">
              Median = middle of the sorted values = {formatNumber(median, 2)}
            </p>
            <p className="break-words">
              Deviation = sqrt({formatNumber(squared, 2)} / {count}) ={" "}
              {formatNumber(deviation, 2)}
            </p>
            <p className="break-words">
              Range = {formatNumber(maximum, 1)} - {formatNumber(minimum, 1)} ={" "}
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
        </>
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            The mean and the median both describe the centre of the data. The
            mean adds every value and divides by the count. The median is the
            middle value after sorting, so a single extreme value moves it less
            than it moves the mean.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            Standard deviation describes the spread. It is the typical distance
            of a value from the mean. These measures appear in quality control,
            surveys and risk, where both the centre and the spread matter.
          </p>
        </>
      }
    />
  );
};
