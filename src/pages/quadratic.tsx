import { useState } from "react";

import { Card } from "../components/card.tsx";
import { QuadraticVisualizer } from "../components/quadratic-visualizer.tsx";
import { ValueControl } from "../components/value-control.tsx";
import { formatNumber } from "../lib/geometry.ts";

export const Quadratic = () => {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const [c, setC] = useState(-4);

  const discriminant = b * b - 4 * a * c;
  const vertexX = -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;
  const sqrtD = Math.sqrt(Math.abs(discriminant));

  const rootLines =
    discriminant > 0
      ? [
          `x₁ = (${formatNumber(-b, 2)} - ${formatNumber(sqrtD, 2)}) / ${formatNumber(2 * a, 2)} = ${formatNumber((-b - sqrtD) / (2 * a), 2)}`,
          `x₂ = (${formatNumber(-b, 2)} + ${formatNumber(sqrtD, 2)}) / ${formatNumber(2 * a, 2)} = ${formatNumber((-b + sqrtD) / (2 * a), 2)}`,
        ]
      : discriminant === 0
        ? [
            `x = ${formatNumber(-b, 2)} / ${formatNumber(2 * a, 2)} = ${formatNumber(vertexX, 2)} (double root)`,
          ]
        : [
            `No real roots. The curve does not cross the x axis.`,
            `Complex roots: ${formatNumber(vertexX, 2)} ± ${formatNumber(sqrtD / (2 * a), 2)}i`,
          ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex max-w-2xl flex-col gap-3">
        <h1>Quadratic formula</h1>
        <p className="text-base leading-6 text-muted-foreground">
          Change a, b and c and watch the parabola, the discriminant and the
          roots update. A parabola with a positive a opens upward.
        </p>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
        <QuadraticVisualizer a={a} b={b} c={c} />

        <div className="flex flex-col gap-4">
          <Card className="flex flex-col gap-4">
            <h3>Working</h3>
            <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
              <dt className="text-muted-foreground">a</dt>
              <dd className="text-right tabular-nums">{formatNumber(a, 1)}</dd>
              <dt className="text-muted-foreground">b</dt>
              <dd className="text-right tabular-nums">{formatNumber(b, 1)}</dd>
              <dt className="text-muted-foreground">c</dt>
              <dd className="text-right tabular-nums">{formatNumber(c, 1)}</dd>
              <dt className="text-muted-foreground">Discriminant b² - 4ac</dt>
              <dd className="text-right tabular-nums">
                {formatNumber(discriminant, 2)}
              </dd>
              <dt className="text-muted-foreground">Vertex x</dt>
              <dd className="text-right tabular-nums">
                {formatNumber(vertexX, 2)}
              </dd>
              <dt className="text-muted-foreground">Vertex y</dt>
              <dd className="text-right tabular-nums">
                {formatNumber(vertexY, 2)}
              </dd>
            </dl>
            <div className="flex flex-col gap-1 border-t border-border pt-3">
              {rootLines.map((line) => (
                <p key={line} className="break-words font-mono text-xs">
                  {line}
                </p>
              ))}
            </div>
          </Card>

          <Card className="flex flex-col gap-4">
            <h3>Coefficients</h3>
            <ValueControl
              label="a"
              value={a}
              min={0.1}
              max={5}
              step={0.1}
              onChange={setA}
            />
            <ValueControl
              label="b"
              value={b}
              min={-20}
              max={20}
              step={0.1}
              onChange={setB}
            />
            <ValueControl
              label="c"
              value={c}
              min={-20}
              max={20}
              step={0.1}
              onChange={setC}
            />
          </Card>
        </div>
      </div>
    </div>
  );
};
