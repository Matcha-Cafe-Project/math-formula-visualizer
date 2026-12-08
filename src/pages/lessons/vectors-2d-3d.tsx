import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ResetButton } from "../../components/reset-button.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const INITIAL = { x: 3, y: 4, z: 2 };
const MIN = -10;
const MAX = 10;
const STEP = 0.1;

const clampComponent = (value: number) => {
  const snapped = Math.round(value / STEP) * STEP;
  return Number(Math.min(MAX, Math.max(MIN, snapped)).toFixed(1));
};

export const Vectors2D3D = () => {
  const [x, setX] = useState(INITIAL.x);
  const [y, setY] = useState(INITIAL.y);
  const [z, setZ] = useState(INITIAL.z);

  const magnitude = Math.sqrt(x * x + y * y + z * z);
  const flatLength = Math.hypot(x, y);
  const angleDefined = flatLength > 1e-9;
  const angle = angleDefined ? (Math.atan2(y, x) * 180) / Math.PI : 0;
  const barX = 9.5;

  const reset = () => {
    setX(INITIAL.x);
    setY(INITIAL.y);
    setZ(INITIAL.z);
  };

  const handleDrag = (nextX: number, nextY: number) => {
    setX(clampComponent(nextX));
    setY(clampComponent(nextY));
  };

  return (
    <LessonPage
      title="Vectors in 2D and 3D"
      intro="A vector stores a size and a direction. Change its components and watch the arrow, its length and its angle update."
      level="uni-1"
      strand="matrices"
      plot={
        <PlotCard
          title="The vector projected on the xy plane"
          caption="Blue is the 2D projection (x, y) with a purple endpoint. The purple bar on the right shows the z component. Drag the blue arrow tip to change x and y."
          xMin={-11}
          xMax={11}
          yMin={-11}
          yMax={11}
          xStep={2}
          yStep={2}
          xLabel="x"
          yLabel="y"
          label={`The vector has components x equals ${formatNumber(x, 1)}, y equals ${formatNumber(y, 1)} and z equals ${formatNumber(z, 1)}. Its length is ${formatNumber(magnitude, 2)} and its 2D direction is ${angleDefined ? `${formatNumber(angle, 2)} degrees` : "undefined"}.`}
          onDrag={handleDrag}
        >
          {({ toX, toY, width, height, pad }) => {
            const originX = toX(0);
            const originY = toY(0);
            const endX = toX(x);
            const endY = toY(y);
            const screenLength = Math.hypot(endX - originX, endY - originY);
            const screenAngle = Math.atan2(endY - originY, endX - originX);
            const arrow =
              screenLength > 0.01
                ? {
                    p1: `${endX - 11 * Math.cos(screenAngle - 0.4)},${endY - 11 * Math.sin(screenAngle - 0.4)}`,
                    p2: `${endX - 11 * Math.cos(screenAngle + 0.4)},${endY - 11 * Math.sin(screenAngle + 0.4)}`,
                  }
                : null;
            const arrowLabelX = Math.min(
              width - pad - 10,
              Math.max(
                pad + 10,
                endX +
                  (screenLength > 0 ? 16 * Math.cos(screenAngle) : 0),
              ),
            );
            const arrowLabelY = Math.min(
              height - pad - 10,
              Math.max(
                pad + 10,
                endY +
                  (screenLength > 0 ? 16 * Math.sin(screenAngle) : 0),
              ),
            );
            const barTop = toY(0);
            const barBottom = toY(z);
            const barLabelX = Math.min(
              width - pad - 10,
              Math.max(pad + 10, toX(barX) + 12),
            );
            const barLabelY = Math.min(
              height - pad - 10,
              Math.max(pad + 10, (barTop + barBottom) / 2),
            );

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
                <text
                  x={arrowLabelX}
                  y={arrowLabelY}
                  fill={DIAGRAM_COLORS.a}
                  fontSize={14}
                  fontWeight={600}
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  v
                </text>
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
                <text
                  x={barLabelX}
                  y={barLabelY}
                  fill={DIAGRAM_COLORS.c}
                  fontSize={14}
                  fontWeight={600}
                  textAnchor="start"
                  dominantBaseline="middle"
                >
                  z
                </text>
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
            <dt className="text-muted-foreground">Projection length</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(flatLength, 2)}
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
              |(x, y)| = sqrt(({formatNumber(x, 1)})² + (
              {formatNumber(y, 1)})²) = {formatNumber(flatLength, 2)}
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
            <p className="text-xs leading-5 text-destructive">
              The 2D direction is undefined because x and y are both zero, so
              the projection has no length. The z component still sets the
              vector length.
            </p>
          )}
        </>
      }
      controls={
        <>
          <ValueControl
            label="Component x"
            value={x}
            min={MIN}
            max={MAX}
            step={STEP}
            onChange={(value) => setX(clampComponent(value))}
          />
          <ValueControl
            label="Component y"
            value={y}
            min={MIN}
            max={MAX}
            step={STEP}
            onChange={(value) => setY(clampComponent(value))}
          />
          <ValueControl
            label="Component z"
            value={z}
            min={MIN}
            max={MAX}
            step={STEP}
            onChange={(value) => setZ(clampComponent(value))}
          />
          <ResetButton onClick={reset} />
        </>
      }
      explanation={
        <LessonExplanation
          intro="A vector stores a length and a direction. Its components measure how far it moves along the x, y and z axes."
          example={
            <>
              <p>
                For v = (3, 4, 2), the length is
                sqrt(9 + 16 + 4) = sqrt(29), which is about 5.39.
              </p>
              <p>
                The projection on the xy plane runs 3 across and 4 up, so its
                length is 5 and its direction is atan2(4, 3), which is about
                53.13 degrees. The z component adds 2 to the total length
                without changing that 2D direction.
              </p>
            </>
          }
          formula="|\mathbf v|=\sqrt{x^2+y^2+z^2} \qquad \theta=\operatorname{atan2}(y,x)"
          tryThis={[
            "Set x to 6, y to 8 and z to 0. The length reads 10.00 and the 2D direction reads 53.13 degrees.",
            "Set x to 0 and y to 0 with z at -7. The projection length falls to 0.00, the 2D direction is undefined, and the magnitude is 7.00.",
            "Set x to -4, y to 4 and z to 2. The magnitude reads 6.00 and the 2D direction reads 135.00 degrees.",
          ]}
        />
      }
    />
  );
};
