import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const DotCrossProduct = () => {
  const [a1, setA1] = useState(3);
  const [a2, setA2] = useState(1);
  const [b1, setB1] = useState(1);
  const [b2, setB2] = useState(2);

  const dot = a1 * b1 + a2 * b2;
  const magnitudeA = Math.hypot(a1, a2);
  const magnitudeB = Math.hypot(b1, b2);
  const angleDefined = magnitudeA > 0.01 && magnitudeB > 0.01;
  const cosine = angleDefined
    ? Math.min(1, Math.max(-1, dot / (magnitudeA * magnitudeB)))
    : 0;
  const angle = (Math.acos(cosine) * 180) / Math.PI;
  const cross = a1 * b2 - a2 * b1;

  return (
    <LessonPage
      title="Dot and cross product"
      intro="The dot product measures how much two vectors point the same way. The cross product measures the signed area they span. Drag the components and watch both change."
      level="uni-1"
      strand="matrices"
      plot={
        <PlotCard
          title="Two vectors and the parallelogram they span"
          caption="Blue is vector a, green is vector b, and the blue shape is the parallelogram they span. Purple marks the angle between them."
          xMin={-22}
          xMax={22}
          yMin={-22}
          yMax={22}
          xStep={5}
          yStep={5}
          label={`Vector a is (${formatNumber(a1, 1)}, ${formatNumber(a2, 1)}) and vector b is (${formatNumber(b1, 1)}, ${formatNumber(b2, 1)}). The dot product is ${formatNumber(dot, 2)} and the signed area is ${formatNumber(cross, 2)}.`}
        >
          {({ toX, toY }) => {
            const originX = toX(0);
            const originY = toY(0);
            const drawArrow = (
              vx: number,
              vy: number,
              color: string,
              label: string,
            ) => {
              const endX = toX(vx);
              const endY = toY(vy);
              const length = Math.hypot(vx, vy);
              const screenAngle = Math.atan2(
                endY - originY,
                endX - originX,
              );
              return (
                <g key={label}>
                  <line
                    x1={originX}
                    y1={originY}
                    x2={endX}
                    y2={endY}
                    stroke={color}
                    strokeWidth={2.5}
                  />
                  {length > 0.01 && (
                    <polygon
                      points={`${endX},${endY} ${endX - 11 * Math.cos(screenAngle - 0.4)},${endY - 11 * Math.sin(screenAngle - 0.4)} ${endX - 11 * Math.cos(screenAngle + 0.4)},${endY - 11 * Math.sin(screenAngle + 0.4)}`}
                      fill={color}
                    />
                  )}
                  <circle cx={endX} cy={endY} r={4} fill={color} />
                </g>
              );
            };

            const angleA = Math.atan2(a2, a1);
            const angleB = Math.atan2(b2, b1);
            let delta = angleB - angleA;
            while (delta > Math.PI) delta -= 2 * Math.PI;
            while (delta < -Math.PI) delta += 2 * Math.PI;
            const radius = 30;
            const startX = originX + radius * Math.cos(angleA);
            const startY = originY - radius * Math.sin(angleA);
            const finishX = originX + radius * Math.cos(angleB);
            const finishY = originY - radius * Math.sin(angleB);
            const sweep = delta > 0 ? 0 : 1;

            return (
              <>
                <polygon
                  points={`${toX(0)},${toY(0)} ${toX(a1)},${toY(a2)} ${toX(a1 + b1)},${toY(a2 + b2)} ${toX(b1)},${toY(b2)}`}
                  fill={DIAGRAM_COLORS.a}
                  fillOpacity={0.16}
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={1.5}
                  strokeOpacity={0.7}
                />
                {drawArrow(a1, a2, DIAGRAM_COLORS.a, "a")}
                {drawArrow(b1, b2, DIAGRAM_COLORS.b, "b")}
                {angleDefined && Math.abs(delta) > 0.01 && (
                  <path
                    d={`M${startX} ${startY} A${radius} ${radius} 0 0 ${sweep} ${finishX} ${finishY}`}
                    fill="none"
                    stroke={DIAGRAM_COLORS.c}
                    strokeWidth={2}
                  />
                )}
              </>
            );
          }}
        </PlotCard>
      }
      working={
        <>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
            <dt className="text-muted-foreground">a</dt>
            <dd className="text-right tabular-nums">
              ({formatNumber(a1, 1)}, {formatNumber(a2, 1)})
            </dd>
            <dt className="text-muted-foreground">b</dt>
            <dd className="text-right tabular-nums">
              ({formatNumber(b1, 1)}, {formatNumber(b2, 1)})
            </dd>
            <dt className="text-muted-foreground">Dot product</dt>
            <dd className="text-right tabular-nums">{formatNumber(dot, 2)}</dd>
            <dt className="text-muted-foreground">|a|</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(magnitudeA, 2)}
            </dd>
            <dt className="text-muted-foreground">|b|</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(magnitudeB, 2)}
            </dd>
            <dt className="text-muted-foreground">Angle</dt>
            <dd className="text-right tabular-nums">
              {angleDefined ? `${formatNumber(angle, 2)}°` : "undefined"}
            </dd>
            <dt className="text-muted-foreground">Cross product</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(cross, 2)}
            </dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              a · b = ({formatNumber(a1, 1)})({formatNumber(b1, 1)}) + (
              {formatNumber(a2, 1)})({formatNumber(b2, 1)}) ={" "}
              {formatNumber(dot, 2)}
            </p>
            <p className="break-words">
              |a| = sqrt(({formatNumber(a1, 1)})² + ({formatNumber(a2, 1)})²)
              = {formatNumber(magnitudeA, 2)}
            </p>
            <p className="break-words">
              |b| = sqrt(({formatNumber(b1, 1)})² + ({formatNumber(b2, 1)})²)
              = {formatNumber(magnitudeB, 2)}
            </p>
            <p className="break-words">
              {angleDefined
                ? `cos θ = ${formatNumber(dot, 2)} / (${formatNumber(magnitudeA, 2)} × ${formatNumber(magnitudeB, 2)}) = ${formatNumber(cosine, 2)}, so θ = ${formatNumber(angle, 2)}°`
                : "The angle is undefined because a vector has zero length."}
            </p>
            <p className="break-words">
              a × b = ({formatNumber(a1, 1)})({formatNumber(b2, 1)}) - (
              {formatNumber(a2, 1)})({formatNumber(b1, 1)}) ={" "}
              {formatNumber(cross, 2)}
            </p>
            <p className="break-words">
              Signed area = {formatNumber(cross, 2)}, area size ={" "}
              {formatNumber(Math.abs(cross), 2)}
            </p>
          </div>
        </>
      }
      controls={
        <>
          <ValueControl
            label="a x component"
            value={a1}
            min={-10}
            max={10}
            step={0.1}
            onChange={setA1}
          />
          <ValueControl
            label="a y component"
            value={a2}
            min={-10}
            max={10}
            step={0.1}
            onChange={setA2}
          />
          <ValueControl
            label="b x component"
            value={b1}
            min={-10}
            max={10}
            step={0.1}
            onChange={setB1}
          />
          <ValueControl
            label="b y component"
            value={b2}
            min={-10}
            max={10}
            step={0.1}
            onChange={setB2}
          />
        </>
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            The dot product measures alignment. It is largest when the vectors
            point the same way, zero when they are perpendicular, and negative
            when they point apart.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            The cross product measures the signed area of the parallelogram the
            two vectors span. 3D graphics uses it to find surface normals,
            physics uses it for torque, and geometry uses it to test orientation.
          </p>
        </>
      }
    />
  );
};
