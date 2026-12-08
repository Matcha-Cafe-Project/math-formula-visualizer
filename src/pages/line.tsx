import { useState } from "react";

import { Card } from "../components/card.tsx";
import { LineVisualizer } from "../components/line-visualizer.tsx";
import { ValueControl } from "../components/value-control.tsx";
import { formatNumber } from "../lib/geometry.ts";

const signed = (value: number) =>
  value < 0
    ? `- ${formatNumber(Math.abs(value), 1)}`
    : `+ ${formatNumber(value, 1)}`;

export const Line = () => {
  const [slope, setSlope] = useState(1);
  const [intercept, setIntercept] = useState(0);

  const pointX = 1;
  const pointY = slope * pointX + intercept;
  const runX = 2;
  const runY = slope * runX + intercept;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex max-w-2xl flex-col gap-3">
        <h1>Straight line equation</h1>
        <p className="text-base leading-6 text-muted-foreground">
          Change the slope and intercept. The plot shows the line and a rise
          over run triangle, and the working shows the equation two ways.
        </p>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
        <LineVisualizer slope={slope} intercept={intercept} />

        <div className="flex flex-col gap-4">
          <Card className="flex flex-col gap-4">
            <h3>Working</h3>
            <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
              <dt className="text-muted-foreground">Slope m</dt>
              <dd className="text-right tabular-nums">
                {formatNumber(slope, 1)}
              </dd>
              <dt className="text-muted-foreground">Intercept b</dt>
              <dd className="text-right tabular-nums">
                {formatNumber(intercept, 1)}
              </dd>
              <dt className="text-muted-foreground">Point at x = 1</dt>
              <dd className="text-right tabular-nums">
                (1.0, {formatNumber(pointY, 2)})
              </dd>
              <dt className="text-muted-foreground">Point at x = 2</dt>
              <dd className="text-right tabular-nums">
                (2.0, {formatNumber(runY, 2)})
              </dd>
            </dl>
            <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
              <p className="break-words">
                slope-intercept: y = {formatNumber(slope, 1)}x{" "}
                {signed(intercept)}
              </p>
              <p className="break-words">
                point-slope: y - {formatNumber(pointY, 2)} ={" "}
                {formatNumber(slope, 1)}(x - 1.0)
              </p>
              <p className="break-words">
                rise = {formatNumber(slope, 1)}, run = 1.0
              </p>
            </div>
          </Card>

          <Card className="flex flex-col gap-4">
            <h3>Line controls</h3>
            <ValueControl
              label="Slope m"
              value={slope}
              min={-5}
              max={5}
              step={0.1}
              onChange={setSlope}
            />
            <ValueControl
              label="Intercept b"
              value={intercept}
              min={-10}
              max={10}
              step={0.1}
              onChange={setIntercept}
            />
          </Card>
        </div>
      </div>
    </div>
  );
};
