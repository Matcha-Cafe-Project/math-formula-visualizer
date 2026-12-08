import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ResetButton } from "../../components/reset-button.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const INITIAL = { a: 1, b: 0.5, c: 0, d: 1 };
const MIN = -2;
const MAX = 2;
const STEP = 0.1;

const clampEntry = (value: number) => {
  const snapped = Math.round(value / STEP) * STEP;
  return Number(Math.min(MAX, Math.max(MIN, snapped)).toFixed(1));
};

export const MatrixTransformations = () => {
  const [a, setA] = useState(INITIAL.a);
  const [b, setB] = useState(INITIAL.b);
  const [c, setC] = useState(INITIAL.c);
  const [d, setD] = useState(INITIAL.d);

  const determinant = a * d - b * c;
  const collapsed = Math.abs(determinant) < 0.05;
  const orientation = collapsed
    ? "collapsed"
    : determinant < 0
      ? "flipped"
      : "preserved";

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

  const reset = () => {
    setA(INITIAL.a);
    setB(INITIAL.b);
    setC(INITIAL.c);
    setD(INITIAL.d);
  };

  const handleDrag = (x: number, y: number) => {
    const nextX = clampEntry(x);
    const nextY = clampEntry(y);
    const distanceFirst = Math.hypot(nextX - a, nextY - c);
    const distanceSecond = Math.hypot(nextX - b, nextY - d);
    if (distanceFirst <= distanceSecond) {
      setA(nextX);
      setC(nextY);
    } else {
      setB(nextX);
      setD(nextY);
    }
  };

  return (
    <LessonPage
      title="Matrix multiplication and transformations"
      intro="A 2 by 2 matrix is a rule that moves every point in the plane. Change its entries and watch the unit square stretch, squash or rotate."
      level="uni-2"
      strand="matrices"
      plot={
        <PlotCard
          title="The unit square and its image"
          caption="Green dashed is the unit square. Blue is its image after the matrix is applied, with a purple triangle showing orientation and the origin marked purple. A = T(1,0), B = T(1,1) and C = T(0,1). Drag either blue corner to change the matrix columns."
          xMin={-5}
          xMax={5}
          yMin={-5}
          yMax={5}
          xStep={1}
          yStep={1}
          xLabel="x"
          yLabel="y"
          label={`The matrix with entries ${formatNumber(a, 1)}, ${formatNumber(b, 1)}, ${formatNumber(c, 1)} and ${formatNumber(d, 1)} maps the unit square to a shape with determinant ${formatNumber(determinant, 2)}.`}
          onDrag={handleDrag}
        >
          {({ toX, toY, width, height, pad }) => {
            const labelAt = (
              point: { x: number; y: number },
              text: string,
              offsetY: number,
              preferEnd = false,
            ) => {
              const px = toX(point.x);
              const py = toY(point.y);
              const alignEnd = preferEnd || px > width / 2;
              const rawX = px + (alignEnd ? -10 : 10);
              const labelX = Math.min(
                width - pad - 6,
                Math.max(pad + 6, rawX),
              );
              const labelY = Math.min(
                height - pad - 6,
                Math.max(pad + 12, py + offsetY),
              );
              return (
                <text
                  key={text}
                  x={labelX}
                  y={labelY}
                  fill={DIAGRAM_COLORS.a}
                  fontSize={14}
                  fontWeight={600}
                  textAnchor={alignEnd ? "end" : "start"}
                  dominantBaseline="middle"
                >
                  {text}
                </text>
              );
            };

            return (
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
                {labelAt(image[1], "A", -10)}
                {labelAt(image[2], "B", -10)}
                {labelAt(image[3], "C", 18, true)}
              </>
            );
          }}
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
            <dt className="text-muted-foreground">Orientation</dt>
            <dd className="text-right">{orientation}</dd>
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
            min={MIN}
            max={MAX}
            step={STEP}
            onChange={(value) => setA(clampEntry(value))}
          />
          <ValueControl
            label="Entry b"
            value={b}
            min={MIN}
            max={MAX}
            step={STEP}
            onChange={(value) => setB(clampEntry(value))}
          />
          <ValueControl
            label="Entry c"
            value={c}
            min={MIN}
            max={MAX}
            step={STEP}
            onChange={(value) => setC(clampEntry(value))}
          />
          <ValueControl
            label="Entry d"
            value={d}
            min={MIN}
            max={MAX}
            step={STEP}
            onChange={(value) => setD(clampEntry(value))}
          />
          <ResetButton onClick={reset} />
        </>
      }
      explanation={
        <LessonExplanation
          intro="A 2 by 2 matrix is a rule that moves every point in the plane. Its columns show where the two unit basis vectors land."
          example={
            <>
              <p>
                Take the matrix with a = 2, b = 1, c = 0 and d = 1. It sends
                (1, 0) to (2, 0) and (0, 1) to (1, 1), so the top edge of the
                unit square lands at y = 1 from x = 1 to x = 3.
              </p>
              <p>
                The determinant is 2 times 1 minus 1 times 0, which is 2. The
                image therefore covers 2 square units, twice the area of the
                unit square, and its orientation stays the same.
              </p>
            </>
          }
          formula="\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}ax+by\\cx+dy\end{pmatrix} \qquad \det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc"
          tryThis={[
            "Set a to 0, b to -1, c to 1 and d to 0. The square rotates 90 degrees, the determinant stays 1, and the area stays 1.",
            "Set a to 2 and d to 1 with b and c at 0. The determinant reads 2, so the image covers twice the area of the unit square.",
            "Set a, b, c and d all to 1. The determinant falls to 0, the square collapses onto a line, and the warning appears.",
          ]}
        />
      }
    />
  );
};
