import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const erf = (value: number) => {
  const sign = value < 0 ? -1 : 1;
  const z = Math.abs(value);
  const t = 1 / (1 + 0.3275911 * z);
  const poly =
    t *
    (0.254829592 +
      t *
        (-0.284496736 +
          t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
  return sign * (1 - poly * Math.exp(-z * z));
};

export const NormalDistribution = () => {
  const [mu, setMu] = useState(0);
  const [sigma, setSigma] = useState(1);
  const [x, setX] = useState(1);

  const z = (x - mu) / sigma;
  const below = 0.5 * (1 + erf(z / Math.SQRT2));
  const above = 1 - below;

  const pdf = (value: number) =>
    (1 / (sigma * Math.sqrt(2 * Math.PI))) *
    Math.exp(-0.5 * ((value - mu) / sigma) ** 2);

  const curveLeft = mu - 4 * sigma;
  const curveRight = mu + 4 * sigma;
  const xMin = Math.min(curveLeft, x) - 1;
  const xMax = Math.max(curveRight, x) + 1;
  const stop = Math.min(Math.max(x, curveLeft), curveRight);

  const curvePoints = Array.from({ length: 161 }, (_, index) => {
    const value = curveLeft + (index / 160) * (curveRight - curveLeft);
    return { x: value, y: pdf(value) };
  });

  const shadePoints = Array.from({ length: 81 }, (_, index) => {
    const value = curveLeft + (index / 80) * (stop - curveLeft);
    return { x: value, y: pdf(value) };
  });

  return (
    <LessonPage
      title="Normal distribution and z-scores"
      intro="The normal curve is set by a mean and a standard deviation. A z-score counts how many standard deviations a value sits from the mean."
      level="uni-1"
      strand="statistics"
      plot={
        <PlotCard
          title="Normal curve with the area below x"
          caption="Blue is the normal curve, green marks the mean μ, and purple marks the value x. Purple shading is the area where a value is below x."
          xMin={xMin}
          xMax={xMax}
          yMin={0}
          yMax={1}
          yStep={0.2}
          label={`A normal curve with mean ${formatNumber(mu, 1)} and standard deviation ${formatNumber(sigma, 1)}. The value x is ${formatNumber(x, 1)}, its z-score is ${formatNumber(z, 2)}, and the probability that a value is below x is ${formatNumber(below, 2)}.`}
        >
          {({ toX, toY }) => {
            const curvePath = curvePoints
              .map(
                (point, index) =>
                  `${index === 0 ? "M" : "L"}${toX(point.x)} ${toY(point.y)}`,
              )
              .join(" ");
            const shadePath =
              stop - curveLeft > 1e-9
                ? `M${toX(curveLeft)} ${toY(0)} ${shadePoints
                    .map((point) => `L${toX(point.x)} ${toY(point.y)}`)
                    .join(" ")} L${toX(stop)} ${toY(0)} Z`
                : "";

            return (
              <>
                {shadePath && (
                  <path
                    d={shadePath}
                    fill={DIAGRAM_COLORS.c}
                    fillOpacity={0.3}
                    stroke="none"
                  />
                )}
                <path
                  d={curvePath}
                  fill="none"
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={2.5}
                />
                <line
                  x1={toX(mu)}
                  y1={toY(0)}
                  x2={toX(mu)}
                  y2={toY(pdf(mu))}
                  stroke={DIAGRAM_COLORS.b}
                  strokeWidth={2}
                />
                <circle
                  cx={toX(mu)}
                  cy={toY(pdf(mu))}
                  r={4}
                  fill={DIAGRAM_COLORS.b}
                />
                <line
                  x1={toX(x)}
                  y1={toY(0)}
                  x2={toX(x)}
                  y2={toY(pdf(x))}
                  stroke={DIAGRAM_COLORS.c}
                  strokeWidth={2}
                  strokeDasharray="5 4"
                />
                <circle
                  cx={toX(x)}
                  cy={toY(pdf(x))}
                  r={4}
                  fill={DIAGRAM_COLORS.c}
                />
              </>
            );
          }}
        </PlotCard>
      }
      working={
        <>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
            <dt className="text-muted-foreground">Mean μ</dt>
            <dd className="text-right tabular-nums">{formatNumber(mu, 1)}</dd>
            <dt className="text-muted-foreground">Standard deviation σ</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(sigma, 1)}
            </dd>
            <dt className="text-muted-foreground">Value x</dt>
            <dd className="text-right tabular-nums">{formatNumber(x, 1)}</dd>
            <dt className="text-muted-foreground">z-score</dt>
            <dd className="text-right tabular-nums">{formatNumber(z, 2)}</dd>
            <dt className="text-muted-foreground">P(X &lt; x)</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(below, 2)}
            </dd>
            <dt className="text-muted-foreground">P(X &gt; x)</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(above, 2)}
            </dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              z = (x - μ) / σ = ({formatNumber(x, 1)} - {formatNumber(mu, 1)})
              / {formatNumber(sigma, 1)} = {formatNumber(z, 2)}
            </p>
            <p className="break-words">
              P(X &lt; x) = Φ(z) = Φ({formatNumber(z, 2)}) ={" "}
              {formatNumber(below, 2)}
            </p>
            <p className="break-words">
              P(X &gt; x) = 1 - {formatNumber(below, 2)} ={" "}
              {formatNumber(above, 2)}
            </p>
          </div>
        </>
      }
      controls={
        <>
          <ValueControl
            label="Mean μ"
            value={mu}
            min={-10}
            max={10}
            step={0.1}
            onChange={setMu}
          />
          <ValueControl
            label="Standard deviation σ"
            value={sigma}
            min={0.5}
            max={5}
            step={0.1}
            onChange={setSigma}
          />
          <ValueControl
            label="Value x"
            value={x}
            min={-15}
            max={15}
            step={0.1}
            onChange={setX}
          />
        </>
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            A z-score counts standard deviations from the mean. A value at z = 0
            sits on the mean, and a value at z = 2 sits two standard deviations
            above it.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            The normal model describes measurement error and many natural
            quantities. It standardises test scores and sets the control limits
            in quality control.
          </p>
        </>
      }
    />
  );
};
