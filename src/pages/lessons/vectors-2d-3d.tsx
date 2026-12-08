import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const Vectors2D3D = () => {
  const [x, setX] = useState(3);
  const [y, setY] = useState(4);
  const [z, setZ] = useState(2);

  const magnitude = Math.sqrt(x * x + y * y + z * z);
  const flatLength = Math.hypot(x, y);
  const angle = (Math.atan2(y, x) * 180) / Math.PI;
  const angleDefined = flatLength > 0.01;
  const barX = 9.5;

  return (
    <LessonPage
      title="Vectors in 2D and 3D"
      intro="A vector stores a size and a direction. Change its components and watch the arrow, its length and its angle update."
      level="uni-1"
      strand="matrices"
      plot={
        <PlotCard
          title="The vector projected on the xy plane"
          caption="Blue is the 2D projection (x, y) with a purple endpoint. The purple bar on the right shows the z component."
          xMin={-11}
          xMax={11}
          yMin={-11}
          yMax={11}
          xStep={2}
          yStep={2}
          label={`The vector has components x equals ${formatNumber(x, 1)}, y equals ${formatNumber(y, 1)} and z equals ${formatNumber(z, 1)}. Its length is ${formatNumber(magnitude, 2)} and its 2D direction is ${angleDefined ? `${formatNumber(angle, 2)} degrees` : "undefined"}.`}
        >
          {({ toX, toY }) => {
            const originX = toX(0);
            const originY = toY(0);
            const endX = toX(x);
            const endY = toY(y);
            const screenAngle = Math.atan2(endY - originY, endX - originX);
            const arrow =
              flatLength > 0.01
                ? {
                    p1: `${endX - 11 * Math.cos(screenAngle - 0.4)},${endY - 11 * Math.sin(screenAngle - 0.4)}`,
                    p2: `${endX - 11 * Math.cos(screenAngle + 0.4)},${endY - 11 * Math.sin(screenAngle + 0.4)}`,
                  }
                : null;
            const barTop = toY(0);
            const barBottom = toY(z);

            return (
              <>
                <line
                  x1={toX(x)}
                  y1={toY(0)}
                  x2={toX(x)}
                  y2={toY(y)}
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={1}
                  strokeDasharray="4 4"
                  strokeOpacity={0.6}
                />
                <line
                  x1={toX(0)}
                  y1={toY(y)}
                  x2={toX(x)}
                  y2={toY(y)}
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={1}
                  strokeDasharray="4 4"
                  strokeOpacity={0.6}
                />
                <line
                  x1={originX}
                  y1={originY}
                  x2={endX}
                  y2={endY}
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={2.5}
                />
                {arrow && (
                  <polygon
                    points={`${endX},${endY} ${arrow.p1} ${arrow.p2}`}
                    fill={DIAGRAM_COLORS.a}
                  />
                )}
                <circle
                  cx={endX}
                  cy={endY}
                  r={4.5}
                  fill={DIAGRAM_COLORS.c}
                />
                <line
                  x1={toX(barX)}
                  y1={barTop}
                  x2={toX(barX)}
                  y2={barBottom}
                  stroke={DIAGRAM_COLORS.c}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
                <circle
                  cx={toX(barX)}
                  cy={barBottom}
                  r={3}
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
            <dt className="text-muted-foreground">x</dt>
            <dd className="text-right tabular-nums">{formatNumber(x, 1)}</dd>
            <dt className="text-muted-foreground">y</dt>
            <dd className="text-right tabular-nums">{formatNumber(y, 1)}</dd>
            <dt className="text-muted-foreground">z</dt>
            <dd className="text-right tabular-nums">{formatNumber(z, 1)}</dd>
            <dt className="text-muted-foreground">Magnitude</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(magnitude, 2)}
            </dd>
            <dt className="text-muted-foreground">2D direction</dt>
            <dd className="text-right tabular-nums">
              {angleDefined ? `${formatNumber(angle, 2)}°` : "undefined"}
            </dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              |v| = sqrt(({formatNumber(x, 1)})² + ({formatNumber(y, 1)})² + (
              {formatNumber(z, 1)})²) = {formatNumber(magnitude, 2)}
            </p>
            <p className="break-words">
              θ = atan2({formatNumber(y, 1)}, {formatNumber(x, 1)}) ={" "}
              {angleDefined ? `${formatNumber(angle, 2)}°` : "undefined"}
            </p>
            <p className="break-words">
              v = ({formatNumber(x, 1)}, {formatNumber(y, 1)},{" "}
              {formatNumber(z, 1)})
            </p>
          </div>
          {!angleDefined && (
            <p className="text-xs leading-5 text-muted-foreground">
              The 2D direction is undefined because x and y are both zero, so
              the projection has no length.
            </p>
          )}
        </>
      }
      controls={
        <>
          <ValueControl
            label="Component x"
            value={x}
            min={-10}
            max={10}
            step={0.1}
            onChange={setX}
          />
          <ValueControl
            label="Component y"
            value={y}
            min={-10}
            max={10}
            step={0.1}
            onChange={setY}
          />
          <ValueControl
            label="Component z"
            value={z}
            min={-10}
            max={10}
            step={0.1}
            onChange={setZ}
          />
        </>
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            A vector stores a size and a direction in one object. Its components
            split that arrow along the x, y and z axes, and the magnitude reads
            the length back from them.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            Graphics uses vectors to place and move objects, physics uses them
            for force and velocity, and data uses them to hold several
            measurements at once.
          </p>
        </>
      }
    />
  );
};
