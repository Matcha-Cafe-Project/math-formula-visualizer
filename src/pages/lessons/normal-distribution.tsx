import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ResetButton } from "../../components/reset-button.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const INITIAL_MU = 0;
const INITIAL_SIGMA = 1;
const INITIAL_X = 1;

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

const snapToStep = (value: number, min: number, max: number, step: number) => {
  const clamped = Math.min(max, Math.max(min, value));
  const snapped = Math.round((clamped - min) / step) * step + min;
  return Number(snapped.toFixed(6));
};

export const NormalDistribution = () => {
  const [mu, setMu] = useState(INITIAL_MU);
  const [sigma, setSigma] = useState(INITIAL_SIGMA);
  const [x, setX] = useState(INITIAL_X);

  const safeSigma = sigma > 0 ? sigma : 1e-9;
  const z = (x - mu) / safeSigma;
  const below = 0.5 * (1 + erf(z / Math.SQRT2));
  const above = 1 - below;

  const pdf = (value: number) =>
    (1 / (safeSigma * Math.sqrt(2 * Math.PI))) *
    Math.exp(-0.5 * ((value - mu) / safeSigma) ** 2);

  const peak = pdf(mu);
  const yMin = 0;
  const yMax = Math.max(peak * 1.18, 0.05);

  const curveLeft = mu - 4 * safeSigma;
  const curveRight = mu + 4 * safeSigma;
  const stop = Math.min(Math.max(x, curveLeft), curveRight);
  const xMin = curveLeft - 0.5;
  const xMax = curveRight + 0.5;

  const curvePoints = Array.from({ length: 241 }, (_, index) => {
    const value = curveLeft + (index / 240) * (curveRight - curveLeft);
    return { x: value, y: pdf(value) };
  });

  const shadePoints = Array.from({ length: 161 }, (_, index) => {
    const value = curveLeft + (index / 160) * (stop - curveLeft);
    return { x: value, y: pdf(value) };
  });

  const reset = () => {
    setMu(INITIAL_MU);
    setSigma(INITIAL_SIGMA);
    setX(INITIAL_X);
  };

  return (
    <LessonPage
      title="Normal distribution and z-scores"
      intro="The normal curve is set by a mean and a standard deviation. A z-score counts how many standard deviations a value sits from the mean."
      level="uni-1"
      strand="statistics"
      plot={
        <PlotCard
          title="Normal curve with the area below x"
          caption="Blue is the normal curve, green marks the mean μ, and purple marks the value x. Purple shading is the area where a value is below x, drawn within four standard deviations of the mean."
          xMin={xMin}
          xMax={xMax}
          yMin={yMin}
          yMax={yMax}
          xLabel="x"
          yLabel="Probability density"
          onDrag={(next) => setX(snapToStep(next, -15, 15, 0.1))}
          label={`A normal curve with mean ${formatNumber(mu, 1)} and standard deviation ${formatNumber(sigma, 1)}. The value x is ${formatNumber(x, 1)}, its z-score is ${formatNumber(z, 2)}, and the probability that a value is below x is ${formatNumber(below, 2)}.`}
        >
          {({ toX, toY, width, height, pad }) => {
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
            const tailLabelX = Math.min(
              width - pad - 82,
              Math.max(pad + 82, (toX(curveLeft) + toX(stop)) / 2),
            );
            const tailLabelY = Math.min(
              height - pad - 8,
              Math.max(pad + 14, toY(peak * 0.55)),
            );
            const meanLabelX = Math.min(
              width - pad - 40,
              Math.max(pad + 40, toX(mu)),
            );
            const meanLabelY = Math.min(
              height - pad - 8,
              Math.max(pad + 14, toY(peak) - 10),
            );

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
                <text
                  x={meanLabelX}
                  y={meanLabelY}
                  fill={DIAGRAM_COLORS.b}
                  fontSize={12}
                  textAnchor="middle"
                >
                  μ = {formatNumber(mu, 1)}
                </text>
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
                <text
                  x={tailLabelX}
                  y={tailLabelY}
                  fill={DIAGRAM_COLORS.edge}
                  fontSize={12}
                  textAnchor="middle"
                >
                  P(X &lt; {formatNumber(x, 1)}) = {formatNumber(below, 2)}
                </text>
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
              z = (x − μ) / σ = ({formatNumber(x, 1)} − {formatNumber(mu, 1)})
              / {formatNumber(sigma, 1)} = {formatNumber(z, 2)}
            </p>
            <p className="break-words">
              P(X &lt; x) = Φ(z) = Φ({formatNumber(z, 2)}) ={" "}
              {formatNumber(below, 2)}
            </p>
            <p className="break-words">
              P(X &gt; x) = 1 − {formatNumber(below, 2)} ={" "}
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
            onChange={(next) => setMu(snapToStep(next, -10, 10, 0.1))}
          />
          <ValueControl
            label="Standard deviation σ"
            value={sigma}
            min={0.5}
            max={5}
            step={0.1}
            onChange={(next) => setSigma(snapToStep(next, 0.5, 5, 0.1))}
          />
          <ValueControl
            label="Value x"
            value={x}
            min={-15}
            max={15}
            step={0.1}
            onChange={(next) => setX(snapToStep(next, -15, 15, 0.1))}
          />
          <ResetButton onClick={reset} />
        </>
      }
      explanation={
        <LessonExplanation
          intro="A z-score counts standard deviations from the mean. A value at z = 0 sits on the mean, and a value at z = 2 sits two standard deviations above it."
          example={
            <>
              <p>
                Take μ = 0, σ = 1 and x = 1. The z-score is (1 − 0) / 1 = 1,
                and about 84% of values sit below 1.
              </p>
              <p>
                Take μ = 70, σ = 10 and x = 85. The z-score is (85 − 70) / 10 =
                1.5, and about 93% of values sit below 85.
              </p>
            </>
          }
          formula="z=\frac{x-\mu}{\sigma}"
          tryThis={[
            "Set μ = 0, σ = 1 and x = 1. The z-score is 1 and the shaded area below x is about 0.84.",
            "Set μ = 5 and x = 5. The z-score is 0 and the shaded area is 0.50, because the curve is symmetric about the mean.",
            "Set σ = 5 with μ = 0. The curve flattens, and x = 1 gives a z-score of 0.2, so the shaded area is closer to 0.50.",
          ]}
        />
      }
    />
  );
};
