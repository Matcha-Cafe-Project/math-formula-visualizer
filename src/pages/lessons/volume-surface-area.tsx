import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ResetButton } from "../../components/reset-button.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const INITIAL_LENGTH = 6;
const INITIAL_WIDTH = 4;
const INITIAL_HEIGHT = 3;
const MIN_SIDE = 1;
const MAX_SIDE = 10;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const VolumeSurfaceArea = () => {
  const [length, setLength] = useState(INITIAL_LENGTH);
  const [width, setWidth] = useState(INITIAL_WIDTH);
  const [height, setHeight] = useState(INITIAL_HEIGHT);

  const volume = length * width * height;
  const surfaceArea =
    2 * (length * width + length * height + width * height);
  const diagonal = Math.sqrt(length ** 2 + width ** 2 + height ** 2);

  const x0 = 1;
  const y0 = 1;
  const depth = Math.min(length * 0.35, 3.5);
  const xMax = Math.max(12, x0 + width + depth + 1.5);
  const yMax = Math.max(12, y0 + height + depth + 1.5);

  const updateLength = (next: number) =>
    setLength(clamp(next, MIN_SIDE, MAX_SIDE));
  const updateWidth = (next: number) =>
    setWidth(clamp(next, MIN_SIDE, MAX_SIDE));
  const updateHeight = (next: number) =>
    setHeight(clamp(next, MIN_SIDE, MAX_SIDE));

  const reset = () => {
    setLength(INITIAL_LENGTH);
    setWidth(INITIAL_WIDTH);
    setHeight(INITIAL_HEIGHT);
  };

  return (
    <LessonPage
      title="Volume and surface area of solids"
      intro="A rectangular box has three sizes. Change them and watch how the space inside and the area of its outside change at different rates."
      level="grade-10"
      strand="geometry"
      plot={
        <PlotCard
          title="A box drawn from its length, width and height"
          caption="Blue edges are the box. The purple dot marks the near bottom corner. Depth runs back at an angle so the hidden edges stay visible."
          xMin={0}
          xMax={xMax}
          yMin={0}
          yMax={yMax}
          xStep={2}
          yStep={2}
          xLabel="x (units)"
          yLabel="y (units)"
          label={`A box with length ${formatNumber(length, 1)}, width ${formatNumber(width, 1)} and height ${formatNumber(height, 1)}. Its volume is ${formatNumber(volume, 2)} and its surface area is ${formatNumber(surfaceArea, 2)}.`}
        >
          {({ toX, toY }) => {
            const front = [
              { x: x0, y: y0 },
              { x: x0 + width, y: y0 },
              { x: x0 + width, y: y0 + height },
              { x: x0, y: y0 + height },
            ];
            const back = front.map((point) => ({
              x: point.x + depth,
              y: point.y + depth,
            }));
            const polygon = (points: { x: number; y: number }[]) =>
              points.map((point) => `${toX(point.x)},${toY(point.y)}`).join(" ");

            return (
              <>
                <polygon
                  points={polygon(front)}
                  fill={DIAGRAM_COLORS.a}
                  fillOpacity={0.18}
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={2}
                />
                <polygon
                  points={polygon([back[0], back[1], front[1], front[0]])}
                  fill={DIAGRAM_COLORS.a}
                  fillOpacity={0.1}
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={1.5}
                />
                <polygon
                  points={polygon([back[1], back[2], front[2], front[1]])}
                  fill={DIAGRAM_COLORS.a}
                  fillOpacity={0.24}
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={1.5}
                />
                <polygon
                  points={polygon([front[3], back[3], back[2], front[2]])}
                  fill={DIAGRAM_COLORS.b}
                  fillOpacity={0.15}
                  stroke={DIAGRAM_COLORS.b}
                  strokeWidth={1.5}
                />
                <line
                  x1={toX(front[0].x)}
                  y1={toY(front[0].y)}
                  x2={toX(back[0].x)}
                  y2={toY(back[0].y)}
                  stroke={DIAGRAM_COLORS.b}
                  strokeWidth={1.5}
                />
                <circle
                  cx={toX(front[0].x)}
                  cy={toY(front[0].y)}
                  r={5}
                  fill={DIAGRAM_COLORS.c}
                />
                <text
                  x={toX(x0 + width / 2)}
                  y={toY(y0 - 0.55)}
                  textAnchor="middle"
                  fill="#f4f4f4"
                  fontSize={12}
                  fontFamily="var(--ui-font-mono)"
                >
                  w = {formatNumber(width, 1)}
                </text>
                <text
                  x={toX(x0 + 0.35)}
                  y={toY(y0 + height / 2)}
                  textAnchor="start"
                  fill="#f4f4f4"
                  fontSize={12}
                  fontFamily="var(--ui-font-mono)"
                >
                  h = {formatNumber(height, 1)}
                </text>
                <text
                  x={toX(x0 + width / 2 + depth / 2)}
                  y={toY(Math.min(yMax - 0.8, y0 + height + depth + 0.5))}
                  textAnchor="middle"
                  fill={DIAGRAM_COLORS.b}
                  fontSize={12}
                  fontFamily="var(--ui-font-mono)"
                >
                  l = {formatNumber(length, 1)}
                </text>
              </>
            );
          }}
        </PlotCard>
      }
      working={
        <>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
            <dt className="text-muted-foreground">Length</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(length, 1)}
            </dd>
            <dt className="text-muted-foreground">Width</dt>
            <dd className="text-right tabular-nums">{formatNumber(width, 1)}</dd>
            <dt className="text-muted-foreground">Height</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(height, 1)}
            </dd>
            <dt className="text-muted-foreground">Volume</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(volume, 2)}
            </dd>
            <dt className="text-muted-foreground">Surface area</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(surfaceArea, 2)}
            </dd>
            <dt className="text-muted-foreground">Space diagonal</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(diagonal, 2)}
            </dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              V = lwh = {formatNumber(length, 1)} x {formatNumber(width, 1)} x{" "}
              {formatNumber(height, 1)} = {formatNumber(volume, 2)}
            </p>
            <p className="break-words">
              S = 2(lw + lh + wh) = 2({formatNumber(length * width, 2)} +{" "}
              {formatNumber(length * height, 2)} +{" "}
              {formatNumber(width * height, 2)}) ={" "}
              {formatNumber(surfaceArea, 2)}
            </p>
            <p className="break-words">
              d = sqrt(l^2 + w^2 + h^2) = {formatNumber(diagonal, 2)}
            </p>
          </div>
        </>
      }
      controls={
        <>
          <ValueControl
            label="Length"
            value={length}
            min={MIN_SIDE}
            max={MAX_SIDE}
            step={0.1}
            onChange={updateLength}
            unit="units"
          />
          <ValueControl
            label="Width"
            value={width}
            min={MIN_SIDE}
            max={MAX_SIDE}
            step={0.1}
            onChange={updateWidth}
            unit="units"
          />
          <ValueControl
            label="Height"
            value={height}
            min={MIN_SIDE}
            max={MAX_SIDE}
            step={0.1}
            onChange={updateHeight}
            unit="units"
          />
          <ResetButton onClick={reset} />
        </>
      }
      explanation={
        <LessonExplanation
          intro="A rectangular box is fixed by its length, width and height. Volume counts the cubes inside, and surface area adds the six flat faces."
          example={
            <>
              <p>
                Take a box 6 long, 4 wide and 3 high. Its volume is 6 x 4 x 3 =
                72 cubic units.
              </p>
              <p>
                The surface area is 2 x (24 + 18 + 12) = 108 square units. The
                space diagonal is sqrt(36 + 16 + 9) = 7.81 units.
              </p>
            </>
          }
          formula="V = lwh \qquad S = 2(lw + lh + wh)"
          tryThis={[
            "Set all three sides to 10. The volume reaches 1000 and the surface area reaches 600, so volume grows faster than surface area.",
            "Set the height to 1 while the length stays 6 and the width stays 4. Volume falls to 24, but the surface area stays at 68 because the top and bottom faces keep their size.",
            "Set length, width and height to 2, then to 4. Every side doubles, so volume goes from 8 to 64 and surface area from 24 to 96.",
          ]}
        />
      }
    />
  );
};
