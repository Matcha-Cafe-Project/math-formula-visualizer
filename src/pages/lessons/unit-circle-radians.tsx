import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ResetButton } from "../../components/reset-button.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const DEGREES_TO_RADIANS = Math.PI / 180;

const INITIAL_ANGLE = 60;
const MIN_ANGLE = -360;
const MAX_ANGLE = 360;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const quadrantName = (degrees: number) => {
  const normalised = ((degrees % 360) + 360) % 360;
  if (normalised === 0) return "the positive x axis";
  if (normalised === 90) return "the positive y axis";
  if (normalised === 180) return "the negative x axis";
  if (normalised === 270) return "the negative y axis";
  if (normalised < 90) return "quadrant 1";
  if (normalised < 180) return "quadrant 2";
  if (normalised < 270) return "quadrant 3";
  return "quadrant 4";
};

export const UnitCircleRadians = () => {
  const [angle, setAngle] = useState(INITIAL_ANGLE);

  const radians = angle * DEGREES_TO_RADIANS;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  const tan = Math.abs(cos) < 1e-9 ? null : sin / cos;

  const arc = Array.from({ length: 121 }, (_, index) => {
    const t = radians * (index / 120);
    return {
      x: Math.cos(t),
      y: Math.sin(t),
    };
  });

  const updateAngle = (next: number) =>
    setAngle(clamp(Math.round(next), MIN_ANGLE, MAX_ANGLE));

  const reset = () => setAngle(INITIAL_ANGLE);

  const half = radians / 2;
  const angleLabel = {
    x: 1.16 * Math.cos(half),
    y: 1.16 * Math.sin(half),
  };

  return (
    <LessonPage
      title="Unit circle and radians"
      intro="A point on the unit circle has coordinates cosine and sine of its angle. Radians measure that angle with the radius itself as the unit."
      level="grade-11"
      strand="trigonometry"
      plot={
        <PlotCard
          title="A point on the unit circle"
          caption="The purple dot is the point at the chosen angle. Blue is the cosine along the x axis, green is the sine up to the point, and the dashed arc is the angle in radians."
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
            updateAngle(degrees);
          }}
          label={`The unit circle with the point at angle ${formatNumber(angle, 0)} degrees, or ${formatNumber(radians, 2)} radians. Its cosine is ${formatNumber(cos, 2)} and its sine is ${formatNumber(sin, 2)}.`}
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
              <path
                d={arc
                  .map(
                    (point, index) =>
                      `${index === 0 ? "M" : "L"}${toX(point.x)} ${toY(point.y)}`,
                  )
                  .join(" ")}
                fill="none"
                stroke={DIAGRAM_COLORS.c}
                strokeWidth={2}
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
              <circle cx={toX(cos)} cy={toY(sin)} r={5} fill={DIAGRAM_COLORS.c} />
              <text
                x={toX(angleLabel.x)}
                y={toY(angleLabel.y)}
                textAnchor="middle"
                fill="#f4f4f4"
                fontSize={12}
                fontFamily="var(--ui-font-mono)"
              >
                θ = {formatNumber(angle, 0)}°
              </text>
            </>
          )}
        </PlotCard>
      }
      working={
        <>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
            <dt className="text-muted-foreground">Angle in degrees</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(angle, 0)}
            </dd>
            <dt className="text-muted-foreground">Angle in radians</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(radians, 3)}
            </dd>
            <dt className="text-muted-foreground">cos theta</dt>
            <dd className="text-right tabular-nums">{formatNumber(cos, 2)}</dd>
            <dt className="text-muted-foreground">sin theta</dt>
            <dd className="text-right tabular-nums">{formatNumber(sin, 2)}</dd>
            <dt className="text-muted-foreground">tan theta</dt>
            <dd className="text-right tabular-nums">
              {tan === null ? "undefined" : formatNumber(tan, 2)}
            </dd>
            <dt className="text-muted-foreground">Position</dt>
            <dd className="text-right">{quadrantName(angle)}</dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              theta = {formatNumber(angle, 0)} x pi / 180 ={" "}
              {formatNumber(radians, 3)} radians
            </p>
            <p className="break-words">
              cos({formatNumber(angle, 0)}) = {formatNumber(cos, 2)}
            </p>
            <p className="break-words">
              sin({formatNumber(angle, 0)}) = {formatNumber(sin, 2)}
            </p>
            <p className="break-words">
              tan({formatNumber(angle, 0)}) ={" "}
              {tan === null ? "undefined because cos is zero" : formatNumber(tan, 2)}
            </p>
            <p className="break-words">
              Arc length on the unit circle equals the angle in radians,{" "}
              {formatNumber(radians, 3)}
            </p>
          </div>
        </>
      }
      controls={
        <>
          <ValueControl
            label="Angle theta"
            value={angle}
            min={MIN_ANGLE}
            max={MAX_ANGLE}
            step={1}
            onChange={updateAngle}
            decimals={0}
            unit="degrees"
          />
          <ResetButton onClick={reset} />
        </>
      }
      explanation={
        <LessonExplanation
          intro="A point on the unit circle has x equal to the cosine and y equal to the sine of its angle. Radians measure the angle by the length of arc it cuts on the circle."
          example={
            <>
              <p>
                Take an angle of 60 degrees, which is pi / 3 or about 1.047
                radians. The point is at cosine 0.500 and sine 0.866.
              </p>
              <p>
                At 90 degrees cosine is 0 and sine is 1, so tangent is undefined.
                At 180 degrees cosine is -1 and sine is 0.
              </p>
            </>
          }
          formula="\cos\theta = x \qquad \sin\theta = y \qquad x^{2} + y^{2} = 1"
          tryThis={[
            "Set the angle to 90 degrees. The point sits at (0, 1), the cosine line shrinks to zero and the tangent readout says undefined.",
            "Set the angle to 180 degrees. The point lands on the negative x axis with cosine -1, sine 0 and the matching position label.",
            "Set the angle to -90 degrees. The point sits at (0, -1) on the negative y axis, and the position label names that axis.",
          ]}
        />
      }
    />
  );
};
