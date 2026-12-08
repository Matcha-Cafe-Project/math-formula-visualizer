import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ResetButton } from "../../components/reset-button.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const INITIAL = { a1: 3, a2: 1, b1: 1, b2: 2 };
const MIN = -10;
const MAX = 10;
const STEP = 0.1;

const clampComponent = (value: number) => {
  const snapped = Math.round(value / STEP) * STEP;
  return Number(Math.min(MAX, Math.max(MIN, snapped)).toFixed(1));
};

export const DotCrossProduct = () => {
  const [a1, setA1] = useState(INITIAL.a1);
  const [a2, setA2] = useState(INITIAL.a2);
  const [b1, setB1] = useState(INITIAL.b1);
  const [b2, setB2] = useState(INITIAL.b2);

  const dot = a1 * b1 + a2 * b2;
  const magnitudeA = Math.hypot(a1, a2);
  const magnitudeB = Math.hypot(b1, b2);
  const angleDefined = magnitudeA > 1e-9 && magnitudeB > 1e-9;
  const cosine = angleDefined
    ? Math.min(1, Math.max(-1, dot / (magnitudeA * magnitudeB)))
    : 0;
  const angle = angleDefined ? (Math.acos(cosine) * 180) / Math.PI : 0;
  const cross = a1 * b2 - a2 * b1;

  const reset = () => {
    setA1(INITIAL.a1);
    setA2(INITIAL.a2);
    setB1(INITIAL.b1);
    setB2(INITIAL.b2);
  };

  const handleDrag = (x: number, y: number) => {
    const nextX = clampComponent(x);
    const nextY = clampComponent(y);
    const distanceA = Math.hypot(nextX - a1, nextY - a2);
    const distanceB = Math.hypot(nextX - b1, nextY - b2);
    if (distanceA <= distanceB) {
      setA1(nextX);
      setA2(nextY);
    } else {
      setB1(nextX);
      setB2(nextY);
    }
  };

  return (
    <LessonPage
      title="Dot and cross product"
      intro="The dot product measures how much two vectors point the same way. The cross product measures the signed area they span. Drag the components and watch both change."
      level="uni-1"
      strand="matrices"
      plot={
        <PlotCard
          title="Two vectors and the parallelogram they span"
          caption="Blue is vector a, green is vector b, and the translucent blue shape is the parallelogram they span. The purple arc marks the angle between them. Drag either arrow tip to move it."
          xMin={-22}
          xMax={22}
          yMin={-22}
          yMax={22}
          xStep={5}
          yStep={5}
          xLabel="x"
          yLabel="y"
          label={`Vector a is (${formatNumber(a1, 1)}, ${formatNumber(a2, 1)}) and vector b is (${formatNumber(b1, 1)}, ${formatNumber(b2, 1)}). The dot product is ${formatNumber(dot, 2)} and the signed area is ${formatNumber(cross, 2)}.`}
          onDrag={handleDrag}
        >
          {({ toX, toY, width, height, pad }) => {
            const originX = toX(0);
            const originY = toY(0);
            const drawArrow = (
              vx: number,
              vy: number,
              color: string,
              label: string,
            ) => {
              const endX = toX(vx);
              const endY = toY(vy);
              const screenLength = Math.hypot(endX - originX, endY - originY);
              const screenAngle = Math.atan2(
                endY - originY,
                endX - originX,
              );
              const labelX = Math.min(
                width - pad - 10,
                Math.max(
                  pad + 10,
                  endX +
                    (screenLength > 0 ? 16 * Math.cos(screenAngle) : 0),
                ),
              );
              const labelY = Math.min(
                height - pad - 10,
                Math.max(
                  pad + 10,
                  endY +
                    (screenLength > 0 ? 16 * Math.sin(screenAngle) : 0),
                ),
              );
              return (
                <g key={label}>
                  <line
                    x1={originX}
                    y1={originY}
                    x2={endX}
                    y2={endY}
                    stroke={color}
                    strokeWidth={2.5}
                  />
                  {screenLength > 0.01 && (
                    <polygon
                      points={`${endX},${endY} ${endX - 11 * Math.cos(screenAngle - 0.4)},${endY - 11 * Math.sin(screenAngle - 0.4)} ${endX - 11 * Math.cos(screenAngle + 0.4)},${endY - 11 * Math.sin(screenAngle + 0.4)}`}
                      fill={color}
                    />
                  )}
                  <circle cx={endX} cy={endY} r={4} fill={color} />
                  <text
                    x={labelX}
                    y={labelY}
                    fill={color}
                    fontSize={14}
                    fontWeight={600}
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    {label}
                  </text>
                </g>
              );
            };

            const angleA = Math.atan2(a2, a1);
            const angleB = Math.atan2(b2, b1);
            let delta = angleB - angleA;
            while (delta > Math.PI) delta -= 2 * Math.PI;
            while (delta < -Math.PI) delta += 2 * Math.PI;
            const radius = 30;
            const startX = originX + radius * Math.cos(angleA);
            const startY = originY - radius * Math.sin(angleA);
            const finishX = originX + radius * Math.cos(angleB);
            const finishY = originY - radius * Math.sin(angleB);
            const sweep = delta > 0 ? 0 : 1;

            return (
              <>
                <polygon
                  points={`${toX(0)},${toY(0)} ${toX(a1)},${toY(a2)} ${toX(a1 + b1)},${toY(a2 + b2)} ${toX(b1)},${toY(b2)}`}
                  fill={DIAGRAM_COLORS.a}
                  fillOpacity={0.16}
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={1.5}
                  strokeOpacity={0.7}
                />
                {drawArrow(a1, a2, DIAGRAM_COLORS.a, "a")}
                {drawArrow(b1, b2, DIAGRAM_COLORS.b, "b")}
                {angleDefined && Math.abs(delta) > 0.01 && (
                  <path
                    d={`M${startX} ${startY} A${radius} ${radius} 0 0 ${sweep} ${finishX} ${finishY}`}
                    fill="none"
                    stroke={DIAGRAM_COLORS.c}
                    strokeWidth={2}
                  />
                )}
              </>
            );
          }}
        </PlotCard>
      }
      working={
        <>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
            <dt className="text-muted-foreground">a</dt>
            <dd className="text-right tabular-nums">
              ({formatNumber(a1, 1)}, {formatNumber(a2, 1)})
            </dd>
            <dt className="text-muted-foreground">b</dt>
            <dd className="text-right tabular-nums">
              ({formatNumber(b1, 1)}, {formatNumber(b2, 1)})
            </dd>
            <dt className="text-muted-foreground">Dot product</dt>
            <dd className="text-right tabular-nums">{formatNumber(dot, 2)}</dd>
            <dt className="text-muted-foreground">|a|</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(magnitudeA, 2)}
            </dd>
            <dt className="text-muted-foreground">|b|</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(magnitudeB, 2)}
            </dd>
            <dt className="text-muted-foreground">Angle</dt>
            <dd className="text-right tabular-nums">
              {angleDefined ? `${formatNumber(angle, 2)}°` : "undefined"}
            </dd>
            <dt className="text-muted-foreground">Cross product</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(cross, 2)}
            </dd>
            <dt className="text-muted-foreground">Area size |a × b|</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(Math.abs(cross), 2)}
            </dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              a · b = ({formatNumber(a1, 1)})({formatNumber(b1, 1)}) + (
              {formatNumber(a2, 1)})({formatNumber(b2, 1)}) ={" "}
              {formatNumber(dot, 2)}
            </p>
            <p className="break-words">
              |a| = sqrt(({formatNumber(a1, 1)})² + ({formatNumber(a2, 1)})²)
              = {formatNumber(magnitudeA, 2)}
            </p>
            <p className="break-words">
              |b| = sqrt(({formatNumber(b1, 1)})² + ({formatNumber(b2, 1)})²)
              = {formatNumber(magnitudeB, 2)}
            </p>
            <p className="break-words">
              {angleDefined
                ? `cos θ = ${formatNumber(dot, 2)} / (${formatNumber(magnitudeA, 2)} × ${formatNumber(magnitudeB, 2)}) = ${formatNumber(cosine, 2)}, so θ = ${formatNumber(angle, 2)}°`
                : "The angle is undefined because a vector has zero length."}
            </p>
            <p className="break-words">
              a × b = ({formatNumber(a1, 1)})({formatNumber(b2, 1)}) - (
              {formatNumber(a2, 1)})({formatNumber(b1, 1)}) ={" "}
              {formatNumber(cross, 2)}
            </p>
            <p className="break-words">
              Signed area = {formatNumber(cross, 2)}, area size ={" "}
              {formatNumber(Math.abs(cross), 2)}
            </p>
          </div>
          {!angleDefined && (
            <p className="text-xs leading-5 text-destructive">
              The angle is undefined because at least one vector has zero
              length. Move away from the origin to define it.
            </p>
          )}
        </>
      }
      controls={
        <>
          <ValueControl
            label="a x component"
            value={a1}
            min={MIN}
            max={MAX}
            step={STEP}
            onChange={(value) => setA1(clampComponent(value))}
          />
          <ValueControl
            label="a y component"
            value={a2}
            min={MIN}
            max={MAX}
            step={STEP}
            onChange={(value) => setA2(clampComponent(value))}
          />
          <ValueControl
            label="b x component"
            value={b1}
            min={MIN}
            max={MAX}
            step={STEP}
            onChange={(value) => setB1(clampComponent(value))}
          />
          <ValueControl
            label="b y component"
            value={b2}
            min={MIN}
            max={MAX}
            step={STEP}
            onChange={(value) => setB2(clampComponent(value))}
          />
          <ResetButton onClick={reset} />
        </>
      }
      explanation={
        <LessonExplanation
          intro="The dot product combines two vectors into one number that measures alignment. The 2D cross product gives the signed area of the parallelogram they span."
          example={
            <>
              <p>
                For a = (3, 1) and b = (1, 2), the dot product is 3 times 1
                plus 1 times 2, which is 5. The angle is
                acos(5 / (sqrt(10) times sqrt(5))), which is 45 degrees.
              </p>
              <p>
                The cross product is 3 times 2 minus 1 times 1, which is 5, so
                the parallelogram has area 5. Swapping a and b gives -5, which
                shows the orientation reversed.
              </p>
            </>
          }
          formula="\mathbf a\cdot\mathbf b = a_1b_1+a_2b_2 \qquad \mathbf a\times\mathbf b = a_1b_2-a_2b_1 \qquad \cos\theta=\frac{\mathbf a\cdot\mathbf b}{|\mathbf a||\mathbf b|}"
          tryThis={[
            "Set a to (3, 1) and b to (-1, 3). The dot product falls to 0 and the purple angle reads 90 degrees.",
            "Set a to (4, 0) and b to (0, 4). Both magnitudes are 4, the cross product is 16, and the parallelogram is a square of area 16.",
            "Set a to (2, 2) and b to (-2, -2). The dot product is -8, the angle reads 180 degrees, and the cross product is 0.",
          ]}
        />
      }
    />
  );
};
