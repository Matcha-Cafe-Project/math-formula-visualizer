import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const DEGREES_TO_RADIANS = Math.PI / 180;

export const ArcLengthSector = () => {
  const [radius, setRadius] = useState(5);
  const [angle, setAngle] = useState(90);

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
          width={400}
          height={400}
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
            min={1}
            max={10}
            step={0.1}
            onChange={setRadius}
          />
          <ValueControl
            label="Angle theta"
            value={angle}
            min={1}
            max={360}
            step={1}
            onChange={setAngle}
            decimals={0}
          />
        </>
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            Arc length is the distance along the curved edge, and it equals the
            radius multiplied by the angle in radians. Sector area is the same
            angle applied to the full area of the circle.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            These measurements size curved parts such as gears, arches, pizza
            slices and the path of a satellite. Angles in radians make the
            formulas shorter because the angle already counts radius lengths.
          </p>
        </>
      }
    />
  );
};
