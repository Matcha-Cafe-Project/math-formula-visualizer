import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const MatrixTransformations = () => {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0.5);
  const [c, setC] = useState(0);
  const [d, setD] = useState(1);

  const determinant = a * d - b * c;
  const collapsed = Math.abs(determinant) < 0.05;

  const unitSquare = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 1, y: 1 },
    { x: 0, y: 1 },
  ];

  const image = unitSquare.map((point) => ({
    x: a * point.x + b * point.y,
    y: c * point.x + d * point.y,
  }));

  const polygon = (points: { x: number; y: number }[], toX: (value: number) => number, toY: (value: number) => number) =>
    points.map((point) => `${toX(point.x)},${toY(point.y)}`).join(" ");

  return (
    <LessonPage
      title="Matrix multiplication and transformations"
      intro="A 2 by 2 matrix is a rule that moves every point in the plane. Change its entries and watch the unit square stretch, squash or rotate."
      level="uni-2"
      strand="matrices"
      plot={
        <PlotCard
          title="The unit square and its image"
          caption="Green dashed is the unit square. Blue is its image after the matrix is applied, with a purple triangle showing orientation and the origin marked purple."
          xMin={-5}
          xMax={5}
          yMin={-5}
          yMax={5}
          xStep={1}
          yStep={1}
          label={`The matrix with entries ${formatNumber(a, 1)}, ${formatNumber(b, 1)}, ${formatNumber(c, 1)} and ${formatNumber(d, 1)} maps the unit square to a shape with determinant ${formatNumber(determinant, 2)}.`}
        >
          {({ toX, toY }) => (
            <>
              <polygon
                points={polygon(unitSquare, toX, toY)}
                fill="none"
                stroke={DIAGRAM_COLORS.b}
                strokeWidth={2}
                strokeDasharray="6 4"
              />
              <polygon
                points={polygon(image, toX, toY)}
                fill={DIAGRAM_COLORS.a}
                fillOpacity={0.2}
                stroke={DIAGRAM_COLORS.a}
                strokeWidth={2.5}
              />
              <polygon
                points={polygon([image[0], image[1], image[3]], toX, toY)}
                fill={DIAGRAM_COLORS.c}
                fillOpacity={0.35}
                stroke={DIAGRAM_COLORS.c}
                strokeWidth={1.5}
              />
              <circle
                cx={toX(image[0].x)}
                cy={toY(image[0].y)}
                r={5}
                fill={DIAGRAM_COLORS.c}
              />
            </>
          )}
        </PlotCard>
      }
      working={
        <>
          <div className="grid w-24 grid-cols-2 gap-x-3 gap-y-1 border-x-2 border-border px-2 py-1 font-mono text-sm tabular-nums">
            <span className="text-right">{formatNumber(a, 1)}</span>
            <span>{formatNumber(b, 1)}</span>
            <span className="text-right">{formatNumber(c, 1)}</span>
            <span>{formatNumber(d, 1)}</span>
          </div>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
            <dt className="text-muted-foreground">Determinant a d - b c</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(determinant, 2)}
            </dd>
            <dt className="text-muted-foreground">Area scale |det|</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(Math.abs(determinant), 2)}
            </dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              T(x, y) = ({formatNumber(a, 1)} x + {formatNumber(b, 1)} y,{" "}
              {formatNumber(c, 1)} x + {formatNumber(d, 1)} y)
            </p>
            <p className="break-words">
              (0, 0) maps to ({formatNumber(image[0].x, 2)},{" "}
              {formatNumber(image[0].y, 2)})
            </p>
            <p className="break-words">
              (1, 0) maps to ({formatNumber(image[1].x, 2)},{" "}
              {formatNumber(image[1].y, 2)})
            </p>
            <p className="break-words">
              (1, 1) maps to ({formatNumber(image[2].x, 2)},{" "}
              {formatNumber(image[2].y, 2)})
            </p>
            <p className="break-words">
              (0, 1) maps to ({formatNumber(image[3].x, 2)},{" "}
              {formatNumber(image[3].y, 2)})
            </p>
          </div>
          {collapsed && (
            <p className="text-xs leading-5 text-destructive">
              The determinant is near zero, so the square collapses toward a
              line and its area shrinks to nothing.
            </p>
          )}
        </>
      }
      controls={
        <>
          <ValueControl
            label="Entry a"
            value={a}
            min={-2}
            max={2}
            step={0.1}
            onChange={setA}
          />
          <ValueControl
            label="Entry b"
            value={b}
            min={-2}
            max={2}
            step={0.1}
            onChange={setB}
          />
          <ValueControl
            label="Entry c"
            value={c}
            min={-2}
            max={2}
            step={0.1}
            onChange={setC}
          />
          <ValueControl
            label="Entry d"
            value={d}
            min={-2}
            max={2}
            step={0.1}
            onChange={setD}
          />
        </>
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            A matrix is a rule that moves every point at once. Each column says
            where one basis vector lands, and every other point follows from
            those two results.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            The determinant measures how the area scales. A negative determinant
            flips orientation, and a determinant of zero squashes the plane onto
            a line. Graphics, rotations and solving systems all use these rules.
          </p>
        </>
      }
    />
  );
};
