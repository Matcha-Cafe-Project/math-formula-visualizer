import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const DEGREES_TO_RADIANS = Math.PI / 180;

export const TrigIdentities = () => {
  const [theta, setTheta] = useState(30);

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
    { key: "sin", label: "sin^2", value: sinSquared, color: DIAGRAM_COLORS.a },
    { key: "cos", label: "cos^2", value: cosSquared, color: DIAGRAM_COLORS.b },
    { key: "sum", label: "sum", value: 1, color: DIAGRAM_COLORS.c },
  ];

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
            width={400}
            height={400}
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
              </>
            )}
          </PlotCard>

          <PlotCard
            title="sin^2, cos^2 and their sum"
            caption="Blue is sin^2 and green is cos^2. The purple bar and dashed line show their sum, which stays at 1."
            xMin={0}
            xMax={3}
            yMin={-0.18}
            yMax={1.15}
            xStep={1}
            yStep={0.25}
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
            <dt className="text-muted-foreground">sin^2 theta</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(sinSquared, 2)}
            </dd>
            <dt className="text-muted-foreground">cos^2 theta</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(cosSquared, 2)}
            </dd>
            <dt className="text-muted-foreground">sin^2 theta + cos^2 theta</dt>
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
              sin^2({formatNumber(theta, 0)}) + cos^2({formatNumber(theta, 0)})
              = {formatNumber(sum, 2)}
            </p>
            <p className="break-words">
              sin(2 * {formatNumber(theta, 0)}) = 2 sin cos ={" "}
              {formatNumber(sinDouble, 2)}
            </p>
            <p className="break-words">
              cos(2 * {formatNumber(theta, 0)}) = cos^2 - sin^2 ={" "}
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
        <ValueControl
          label="Angle theta"
          value={theta}
          min={-360}
          max={360}
          step={1}
          onChange={setTheta}
          decimals={0}
        />
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            An identity is an equation that is true for every angle. The
            Pythagorean identity sin^2(theta) + cos^2(theta) = 1 comes straight
            from the unit circle, where the point always sits one unit from the
            centre.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            Identities let you rewrite an expression in a form that is easier to
            use. They simplify trigonometric equations and appear in signal
            processing, sound and wave analysis.
          </p>
        </>
      }
    />
  );
};
