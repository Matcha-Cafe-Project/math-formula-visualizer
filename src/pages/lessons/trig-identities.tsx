import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ResetButton } from "../../components/reset-button.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const DEGREES_TO_RADIANS = Math.PI / 180;

const INITIAL_THETA = 30;
const MIN_THETA = -360;
const MAX_THETA = 360;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const TrigIdentities = () => {
  const [theta, setTheta] = useState(INITIAL_THETA);

  const radians = theta * DEGREES_TO_RADIANS;
  const sin = Math.sin(radians);
  const cos = Math.cos(radians);
  const sinSquared = sin * sin;
  const cosSquared = cos * cos;
  const sum = sinSquared + cosSquared;
  const tan = Math.abs(cos) < 1e-9 ? null : sin / cos;
  const sinDouble = Math.sin(2 * radians);
  const cosDouble = Math.cos(2 * radians);

  const bars = [
    { key: "sin", label: "sin²", value: sinSquared, color: DIAGRAM_COLORS.a },
    { key: "cos", label: "cos²", value: cosSquared, color: DIAGRAM_COLORS.b },
    { key: "sum", label: "sum", value: sum, color: DIAGRAM_COLORS.c },
  ];

  const updateTheta = (next: number) =>
    setTheta(clamp(Math.round(next), MIN_THETA, MAX_THETA));

  const reset = () => setTheta(INITIAL_THETA);

  const half = radians / 2;
  const angleLabel = {
    x: 1.16 * Math.cos(half),
    y: 1.16 * Math.sin(half),
  };

  return (
    <LessonPage
      title="Trig identities"
      intro="The Pythagorean identity ties sine and cosine together for every angle. Change theta and watch the point on the unit circle and the matching squares."
      level="grade-12"
      strand="trigonometry"
      plot={
        <div className="flex flex-col gap-4">
          <PlotCard
            title="Point on the unit circle"
            caption="Blue runs along the x axis to the cosine. Green runs up to the sine. The purple dot is the point at angle theta."
            xMin={-1.3}
            xMax={1.3}
            yMin={-1.3}
            yMax={1.3}
            xStep={0.5}
            yStep={0.5}
            xLabel="x (cosine)"
            yLabel="y (sine)"
            width={400}
            height={400}
            onDrag={(x, y) => {
              const degrees = (Math.atan2(y, x) * 180) / Math.PI;
              updateTheta(degrees);
            }}
            label={`Unit circle with the point at cosine ${formatNumber(cos, 2)} and sine ${formatNumber(sin, 2)} for an angle of ${formatNumber(theta, 0)} degrees.`}
          >
            {({ toX, toY }) => (
              <>
                <circle
                  cx={toX(0)}
                  cy={toY(0)}
                  r={toX(1) - toX(0)}
                  fill="none"
                  stroke="var(--ui-muted-foreground)"
                  strokeOpacity={0.5}
                  strokeWidth={1.5}
                />
                <line
                  x1={toX(0)}
                  y1={toY(0)}
                  x2={toX(cos)}
                  y2={toY(0)}
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={2}
                  strokeDasharray="4 3"
                />
                <line
                  x1={toX(cos)}
                  y1={toY(0)}
                  x2={toX(cos)}
                  y2={toY(sin)}
                  stroke={DIAGRAM_COLORS.b}
                  strokeWidth={2}
                  strokeDasharray="4 3"
                />
                <line
                  x1={toX(0)}
                  y1={toY(0)}
                  x2={toX(cos)}
                  y2={toY(sin)}
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={2}
                />
                <circle
                  cx={toX(cos)}
                  cy={toY(sin)}
                  r={5}
                  fill={DIAGRAM_COLORS.c}
                />
                <text
                  x={toX(angleLabel.x)}
                  y={toY(angleLabel.y)}
                  textAnchor="middle"
                  fill="#f4f4f4"
                  fontSize={12}
                  fontFamily="var(--ui-font-mono)"
                >
                  θ = {formatNumber(theta, 0)}°
                </text>
              </>
            )}
          </PlotCard>

          <PlotCard
            title="sin², cos² and their sum"
            caption="Blue is sin² and green is cos². The purple bar and dashed line show their sum, which stays at 1."
            xMin={0}
            xMax={3}
            yMin={-0.18}
            yMax={1.15}
            xStep={1}
            yStep={0.25}
            xLabel="Term"
            yLabel="Value"
            label={`Bar chart: sin squared is ${formatNumber(sinSquared, 2)}, cos squared is ${formatNumber(cosSquared, 2)}, and their sum is ${formatNumber(sum, 2)}.`}
          >
            {({ toX, toY }) => (
              <>
                <line
                  x1={toX(0)}
                  y1={toY(1)}
                  x2={toX(3)}
                  y2={toY(1)}
                  stroke={DIAGRAM_COLORS.c}
                  strokeWidth={1.5}
                  strokeDasharray="5 4"
                />
                {bars.map((bar, index) => {
                  const center = index + 0.5;
                  const left = toX(center - 0.3);
                  const right = toX(center + 0.3);
                  return (
                    <g key={bar.key}>
                      <rect
                        x={left}
                        y={toY(bar.value)}
                        width={right - left}
                        height={toY(0) - toY(bar.value)}
                        fill={bar.color}
                        fillOpacity={0.85}
                      />
                      <text
                        x={toX(center)}
                        y={toY(0) + 16}
                        textAnchor="middle"
                        fill="#f4f4f4"
                        fontSize={12}
                        fontFamily="var(--ui-font-mono)"
                      >
                        {bar.label}
                      </text>
                    </g>
                  );
                })}
              </>
            )}
          </PlotCard>
        </div>
      }
      working={
        <>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
            <dt className="text-muted-foreground">Theta</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(theta, 0)} degrees
            </dd>
            <dt className="text-muted-foreground">sin theta</dt>
            <dd className="text-right tabular-nums">{formatNumber(sin, 2)}</dd>
            <dt className="text-muted-foreground">cos theta</dt>
            <dd className="text-right tabular-nums">{formatNumber(cos, 2)}</dd>
            <dt className="text-muted-foreground">sin² theta</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(sinSquared, 2)}
            </dd>
            <dt className="text-muted-foreground">cos² theta</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(cosSquared, 2)}
            </dd>
            <dt className="text-muted-foreground">sin² theta + cos² theta</dt>
            <dd className="text-right tabular-nums">{formatNumber(sum, 2)}</dd>
            <dt className="text-muted-foreground">tan theta</dt>
            <dd className="text-right tabular-nums">
              {tan === null ? "undefined" : formatNumber(tan, 2)}
            </dd>
            <dt className="text-muted-foreground">sin(2 theta)</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(sinDouble, 2)}
            </dd>
            <dt className="text-muted-foreground">cos(2 theta)</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(cosDouble, 2)}
            </dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              sin²({formatNumber(theta, 0)}) + cos²({formatNumber(theta, 0)}) ={" "}
              {formatNumber(sum, 2)}
            </p>
            <p className="break-words">
              sin(2 x {formatNumber(theta, 0)}) = 2 sin cos ={" "}
              {formatNumber(sinDouble, 2)}
            </p>
            <p className="break-words">
              cos(2 x {formatNumber(theta, 0)}) = cos² - sin² ={" "}
              {formatNumber(cosDouble, 2)}
            </p>
            <p className="break-words">
              tan({formatNumber(theta, 0)}) ={" "}
              {tan === null ? "undefined, cos is zero" : formatNumber(tan, 2)}
            </p>
          </div>
        </>
      }
      controls={
        <>
          <ValueControl
            label="Angle theta"
            value={theta}
            min={MIN_THETA}
            max={MAX_THETA}
            step={1}
            onChange={updateTheta}
            decimals={0}
            unit="degrees"
          />
          <ResetButton onClick={reset} />
        </>
      }
      explanation={
        <LessonExplanation
          intro="The Pythagorean identity says sine squared plus cosine squared equals 1 for every angle. It follows from the unit circle, where every point is one unit from the centre."
          example={
            <>
              <p>
                Take 30 degrees. Sine is 0.500 and cosine is 0.866, so their
                squares are 0.250 and 0.750, which add to 1.000.
              </p>
              <p>
                At the same angle the double angle is 60 degrees. Sine of 60 is
                0.866 and cosine of 60 is 0.500, matching the formulas 2 sin cos
                and cos squared minus sine squared.
              </p>
            </>
          }
          formula="\sin^{2}\theta + \cos^{2}\theta = 1 \qquad \sin 2\theta = 2\sin\theta\cos\theta"
          tryThis={[
            "Set theta to 45 degrees. Sine and cosine are both 0.707, so each square is 0.500 and the two bars are equal.",
            "Set theta to 90 degrees. The sine bar fills to 1, the cosine bar drops to 0, and tangent becomes undefined.",
            "Set theta to 30 degrees. Sine of the double angle 60 is 0.866, which equals 2 x 0.500 x 0.866.",
          ]}
        />
      }
    />
  );
};
