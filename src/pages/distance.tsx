import { useState } from "react";

import { Card } from "../components/card.tsx";
import {
  DistanceVisualizer,
  type PlotPoint,
} from "../components/distance-visualizer.tsx";
import { ValueControl } from "../components/value-control.tsx";
import { formatNumber } from "../lib/geometry.ts";

export const Distance = () => {
  const [p1, setP1] = useState<PlotPoint>({ x: -4, y: -2 });
  const [p2, setP2] = useState<PlotPoint>({ x: 3, y: 4 });

  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const distance = Math.hypot(dx, dy);
  const midpoint = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };

  const update = (key: "p1" | "p2", next: PlotPoint) => {
    if (key === "p1") setP1(next);
    else setP2(next);
  };

  const coordinate = (key: "p1" | "p2", axis: "x" | "y") => ({
    value: key === "p1" ? p1[axis] : p2[axis],
    onChange: (value: number) =>
      update(key, {
        ...(key === "p1" ? p1 : p2),
        [axis]: value,
      }),
  });

  return (
    <div className="flex flex-col gap-8">
      <div className="flex max-w-2xl flex-col gap-3">
        <h1>Distance formula</h1>
        <p className="text-base leading-6 text-muted-foreground">
          Drag the two points or type their coordinates. The dashed legs show
          delta x and delta y, and the working panel shows the distance and
          midpoint.
        </p>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
        <DistanceVisualizer p1={p1} p2={p2} onChange={update} />

        <div className="flex flex-col gap-4">
          <Card className="flex flex-col gap-4">
            <h3>Working</h3>
            <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
              <dt className="text-muted-foreground">Point 1</dt>
              <dd className="text-right tabular-nums">
                ({formatNumber(p1.x, 1)}, {formatNumber(p1.y, 1)})
              </dd>
              <dt className="text-muted-foreground">Point 2</dt>
              <dd className="text-right tabular-nums">
                ({formatNumber(p2.x, 1)}, {formatNumber(p2.y, 1)})
              </dd>
              <dt className="text-muted-foreground">Delta x</dt>
              <dd className="text-right tabular-nums">{formatNumber(dx, 2)}</dd>
              <dt className="text-muted-foreground">Delta y</dt>
              <dd className="text-right tabular-nums">{formatNumber(dy, 2)}</dd>
              <dt className="text-muted-foreground">Distance</dt>
              <dd className="text-right tabular-nums">
                {formatNumber(distance, 2)}
              </dd>
              <dt className="text-muted-foreground">Midpoint</dt>
              <dd className="text-right tabular-nums">
                ({formatNumber(midpoint.x, 2)}, {formatNumber(midpoint.y, 2)})
              </dd>
            </dl>
            <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
              <p className="break-words">
                d = sqrt(({formatNumber(dx, 2)})² + ({formatNumber(dy, 2)})²) ={" "}
                {formatNumber(distance, 2)}
              </p>
              <p className="break-words">
                midpoint = (({formatNumber(p1.x, 1)} + {formatNumber(p2.x, 1)}) /
                2, ({formatNumber(p1.y, 1)} + {formatNumber(p2.y, 1)}) / 2) = (
                {formatNumber(midpoint.x, 2)}, {formatNumber(midpoint.y, 2)})
              </p>
            </div>
          </Card>

          <Card className="flex flex-col gap-4">
            <h3>Coordinates</h3>
            <ValueControl
              label="Point 1 x"
              {...coordinate("p1", "x")}
              min={-10}
              max={10}
              step={0.1}
            />
            <ValueControl
              label="Point 1 y"
              {...coordinate("p1", "y")}
              min={-10}
              max={10}
              step={0.1}
            />
            <ValueControl
              label="Point 2 x"
              {...coordinate("p2", "x")}
              min={-10}
              max={10}
              step={0.1}
            />
            <ValueControl
              label="Point 2 y"
              {...coordinate("p2", "y")}
              min={-10}
              max={10}
              step={0.1}
            />
          </Card>
        </div>
      </div>
    </div>
  );
};
