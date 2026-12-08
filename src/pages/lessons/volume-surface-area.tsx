import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const VolumeSurfaceArea = () => {
  const [length, setLength] = useState(6);
  const [width, setWidth] = useState(4);
  const [height, setHeight] = useState(3);

  const volume = length * width * height;
  const surfaceArea =
    2 * (length * width + length * height + width * height);
  const diagonal = Math.sqrt(length ** 2 + width ** 2 + height ** 2);

  const depth = Math.min(length * 0.35, 3.5);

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
          xMax={14}
          yMin={0}
          yMax={14}
          xStep={2}
          yStep={2}
          label={`A box with length ${formatNumber(length, 1)}, width ${formatNumber(width, 1)} and height ${formatNumber(height, 1)}. Its volume is ${formatNumber(volume, 2)} and its surface area is ${formatNumber(surfaceArea, 2)}.`}
        >
          {({ toX, toY }) => {
            const x0 = 1;
            const y0 = 1;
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
            min={1}
            max={10}
            step={0.1}
            onChange={setLength}
          />
          <ValueControl
            label="Width"
            value={width}
            min={1}
            max={10}
            step={0.1}
            onChange={setWidth}
          />
          <ValueControl
            label="Height"
            value={height}
            min={1}
            max={10}
            step={0.1}
            onChange={setHeight}
          />
        </>
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            Volume counts unit cubes that fit inside a solid, so it multiplies
            all three sizes. Surface area adds the areas of the six faces, so it
            grows with the square of the size.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            Packs, tanks and containers are sized by volume. Paint, wrapping and
            cooling depend on surface area, which is why a large tank holds much
            more per unit of outside area than a small one.
          </p>
        </>
      }
    />
  );
};
