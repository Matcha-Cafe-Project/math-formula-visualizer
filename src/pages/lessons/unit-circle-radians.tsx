import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const DEGREES_TO_RADIANS = Math.PI / 180;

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
  const [angle, setAngle] = useState(60);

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
          width={400}
          height={400}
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
        <ValueControl
          label="Angle theta"
          value={angle}
          min={-360}
          max={360}
          step={1}
          onChange={setAngle}
          decimals={0}
        />
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            The unit circle has radius one. A point on it is found by walking
            cosine along the x axis and sine up the y axis. A full turn is 2 pi
            radians, so one radian is about 57 degrees.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            Radians make arc length and rotational speed simple. Angles from the
            unit circle also drive alternating current, sound waves and computer
            graphics.
          </p>
        </>
      }
    />
  );
};
