import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ResetButton } from "../../components/reset-button.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const DEGREES_TO_RADIANS = Math.PI / 180;

const INITIAL_RADIUS = 5;
const INITIAL_ANGLE = 90;
const MIN_RADIUS = 1;
const MAX_RADIUS = 10;
const MIN_ANGLE = 1;
const MAX_ANGLE = 360;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const ArcLengthSector = () => {
  const [radius, setRadius] = useState(INITIAL_RADIUS);
  const [angle, setAngle] = useState(INITIAL_ANGLE);

  const radians = angle * DEGREES_TO_RADIANS;
  const arcLength = radius * radians;
  const sectorArea = 0.5 * radius ** 2 * radians;
  const chord = 2 * radius * Math.sin(radians / 2);

  const steps = Math.max(2, Math.ceil(Math.abs(angle) / 3));
  const points = Array.from({ length: steps + 1 }, (_, index) => {
    const t = radians * (index / steps);
    return {
      x: radius * Math.cos(t),
      y: radius * Math.sin(t),
    };
  });

  const circumference = 2 * Math.PI * radius;

  const updateRadius = (next: number) =>
    setRadius(clamp(next, MIN_RADIUS, MAX_RADIUS));
  const updateAngle = (next: number) =>
    setAngle(clamp(Math.round(next), MIN_ANGLE, MAX_ANGLE));

  const reset = () => {
    setRadius(INITIAL_RADIUS);
    setAngle(INITIAL_ANGLE);
  };

  const mid = radians / 2;
  const radiusLabel = { x: radius / 2, y: -0.6 };
  const arcLabel = {
    x: radius * 0.82 * Math.cos(mid),
    y: radius * 0.82 * Math.sin(mid),
  };
  const angleLabel = {
    x: radius * 0.24 * Math.cos(mid),
    y: radius * 0.24 * Math.sin(mid),
  };

  return (
    <LessonPage
      title="Arc length and sector area"
      intro="An angle carves a slice out of a circle. The radius sets the circle and the angle sets how much of it the slice takes."
      level="grade-10"
      strand="geometry"
      plot={
        <PlotCard
          title="A sector of the circle"
          caption="Blue outlines the sector. The green arc is the curved edge, and the purple dot marks the moving end of the radius."
          xMin={-11}
          xMax={11}
          yMin={-11}
          yMax={11}
          xStep={2}
          yStep={2}
          xLabel="x (units)"
          yLabel="y (units)"
          width={400}
          height={400}
          onDrag={(x, y) => {
            const degrees = (Math.atan2(y, x) * 180) / Math.PI;
            const wrapped = ((degrees % 360) + 360) % 360;
            updateAngle(wrapped === 0 ? MAX_ANGLE : wrapped);
          }}
          label={`A circle of radius ${formatNumber(radius, 1)} with a sector of ${formatNumber(angle, 0)} degrees. The arc length is ${formatNumber(arcLength, 2)} and the sector area is ${formatNumber(sectorArea, 2)}.`}
        >
          {({ toX, toY }) => {
            const polygon = [
              { x: 0, y: 0 },
              ...points,
            ]
              .map((point) => `${toX(point.x)},${toY(point.y)}`)
              .join(" ");
            const arcPath = points
              .map(
                (point, index) =>
                  `${index === 0 ? "M" : "L"}${toX(point.x)} ${toY(point.y)}`,
              )
              .join(" ");
            return (
              <>
                <circle
                  cx={toX(0)}
                  cy={toY(0)}
                  r={toX(radius) - toX(0)}
                  fill="none"
                  stroke="var(--ui-muted-foreground)"
                  strokeOpacity={0.4}
                  strokeWidth={1}
                  strokeDasharray="4 4"
                />
                <polygon
                  points={polygon}
                  fill={DIAGRAM_COLORS.a}
                  fillOpacity={0.2}
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={2}
                />
                <path
                  d={arcPath}
                  fill="none"
                  stroke={DIAGRAM_COLORS.b}
                  strokeWidth={3}
                />
                <circle
                  cx={toX(0)}
                  cy={toY(0)}
                  r={4}
                  fill={DIAGRAM_COLORS.c}
                />
                <circle
                  cx={toX(points[points.length - 1].x)}
                  cy={toY(points[points.length - 1].y)}
                  r={5}
                  fill={DIAGRAM_COLORS.c}
                />
                <text
                  x={toX(radiusLabel.x)}
                  y={toY(radiusLabel.y)}
                  textAnchor="middle"
                  fill={DIAGRAM_COLORS.a}
                  fontSize={13}
                  fontFamily="var(--ui-font-mono)"
                >
                  r = {formatNumber(radius, 1)}
                </text>
                <text
                  x={toX(arcLabel.x)}
                  y={toY(arcLabel.y)}
                  textAnchor="middle"
                  fill={DIAGRAM_COLORS.b}
                  fontSize={13}
                  fontFamily="var(--ui-font-mono)"
                >
                  arc = {formatNumber(arcLength, 2)}
                </text>
                <text
                  x={toX(angleLabel.x)}
                  y={toY(angleLabel.y)}
                  textAnchor="middle"
                  fill="#f4f4f4"
                  fontSize={13}
                  fontFamily="var(--ui-font-mono)"
                >
                  θ = {formatNumber(angle, 0)}°
                </text>
              </>
            );
          }}
        </PlotCard>
      }
      working={
        <>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
            <dt className="text-muted-foreground">Radius r</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(radius, 1)}
            </dd>
            <dt className="text-muted-foreground">Angle theta</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(angle, 0)} degrees
            </dd>
            <dt className="text-muted-foreground">Angle in radians</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(radians, 3)}
            </dd>
            <dt className="text-muted-foreground">Arc length</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(arcLength, 2)}
            </dd>
            <dt className="text-muted-foreground">Sector area</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(sectorArea, 2)}
            </dd>
            <dt className="text-muted-foreground">Chord</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(chord, 2)}
            </dd>
            <dt className="text-muted-foreground">Full circumference</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(circumference, 2)}
            </dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              theta = {formatNumber(angle, 0)} x pi / 180 ={" "}
              {formatNumber(radians, 3)} rad
            </p>
            <p className="break-words">
              arc = r theta = {formatNumber(radius, 1)} x{" "}
              {formatNumber(radians, 3)} = {formatNumber(arcLength, 2)}
            </p>
            <p className="break-words">
              area = 0.5 r^2 theta = 0.5 x {formatNumber(radius ** 2, 2)} x{" "}
              {formatNumber(radians, 3)} = {formatNumber(sectorArea, 2)}
            </p>
            <p className="break-words">
              chord = 2 r sin(theta / 2) = {formatNumber(chord, 2)}
            </p>
          </div>
        </>
      }
      controls={
        <>
          <ValueControl
            label="Radius r"
            value={radius}
            min={MIN_RADIUS}
            max={MAX_RADIUS}
            step={0.1}
            onChange={updateRadius}
            unit="units"
          />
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
          intro="An angle cuts a wedge from a circle, and the radius fixes how large the circle is. The arc length is the curved edge of the wedge and the sector area is the surface it covers."
          example={
            <>
              <p>
                Take a radius of 5 and an angle of 90 degrees. In radians the
                angle is pi / 2, about 1.571.
              </p>
              <p>
                The arc length is 5 x 1.571 = 7.85 and the sector area is 0.5 x
                25 x 1.571 = 19.63. The chord across the wedge is 7.07.
              </p>
            </>
          }
          formula="s = r\theta \qquad A = \frac{1}{2} r^{2}\theta"
          tryThis={[
            "Set the radius to 10 with the angle at 90 degrees. The arc length doubles to 15.71 and the sector area grows four times to 78.54.",
            "Set the angle to 180 degrees. The sector becomes a half circle, the arc is 15.71 at radius 5, and the chord equals the diameter, 10.00.",
            "Set the angle to 360 degrees. The sector covers the whole circle, so the arc equals the circumference 31.42 and the area equals 78.54.",
          ]}
        />
      }
    />
  );
};
