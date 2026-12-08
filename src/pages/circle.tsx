import { useState } from "react";

import { Card } from "../components/card.tsx";
import { CircleVisualizer } from "../components/circle-visualizer.tsx";
import { ValueControl } from "../components/value-control.tsx";
import { formatLength, formatNumber } from "../lib/geometry.ts";

export const Circle = () => {
  const [radius, setRadius] = useState(20);
  const area = Math.PI * radius * radius;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex max-w-2xl flex-col gap-3">
        <h1>Circle area</h1>
        <p className="text-base leading-6 text-muted-foreground">
          Change the radius and compare the area with the circumference. The
          circle keeps its true size against a fixed grid.
        </p>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
        <CircleVisualizer radius={radius} />

        <div className="flex flex-col gap-4">
          <Card className="flex flex-col gap-4">
            <h3>Working</h3>
            <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
              <dt className="text-muted-foreground">Radius r</dt>
              <dd className="text-right tabular-nums">
                {formatLength(radius)}
              </dd>
              <dt className="text-muted-foreground">Area A = πr²</dt>
              <dd className="text-right tabular-nums">
                {formatNumber(area, 2)}
              </dd>
              <dt className="text-muted-foreground">Circumference C = 2πr</dt>
              <dd className="text-right tabular-nums">
                {formatNumber(circumference, 2)}
              </dd>
            </dl>
            <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
              <p className="break-words">
                A = π × {formatLength(radius)}² = {formatNumber(area, 2)}
              </p>
              <p className="break-words">
                C = 2 × π × {formatLength(radius)} ={" "}
                {formatNumber(circumference, 2)}
              </p>
            </div>
          </Card>

          <Card className="flex flex-col gap-4">
            <h3>Radius</h3>
            <ValueControl
              label="Radius r"
              value={radius}
              min={0.1}
              max={50}
              step={0.1}
              onChange={setRadius}
            />
            <p className="text-xs leading-5 text-muted-foreground">
              The radius runs from 0.1 to 50 in steps of 0.1.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};
