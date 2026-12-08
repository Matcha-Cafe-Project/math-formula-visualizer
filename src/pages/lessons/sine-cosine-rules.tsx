import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ResetButton } from "../../components/reset-button.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const DEGREES_TO_RADIANS = Math.PI / 180;
const RADIANS_TO_DEGREES = 180 / Math.PI;

const INITIAL_SIDE_A = 6;
const INITIAL_SIDE_B = 5;
const INITIAL_ANGLE_C = 60;
const MIN_SIDE = 1;
const MAX_SIDE = 10;
const MIN_ANGLE_C = 10;
const MAX_ANGLE_C = 170;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const clampUnit = (value: number) => Math.min(1, Math.max(-1, value));

export const SineCosineRules = () => {
  const [sideA, setSideA] = useState(INITIAL_SIDE_A);
  const [sideB, setSideB] = useState(INITIAL_SIDE_B);
  const [angleC, setAngleC] = useState(INITIAL_ANGLE_C);

  const radiansC = angleC * DEGREES_TO_RADIANS;
  const cosC = Math.cos(radiansC);
  const sideCSquared =
    sideA ** 2 + sideB ** 2 - 2 * sideA * sideB * cosC;
  const sideC =
    sideCSquared > 0 && Number.isFinite(sideCSquared)
      ? Math.sqrt(sideCSquared)
      : Number.NaN;

  let angleA = Number.NaN;
  let angleB = Number.NaN;
  if (Number.isFinite(sideC) && sideC > 0) {
    const cosA = (sideB ** 2 + sideC ** 2 - sideA ** 2) / (2 * sideB * sideC);
    angleA = Math.acos(clampUnit(cosA)) * RADIANS_TO_DEGREES;
    angleB = 180 - angleA - angleC;
  }

  const possible =
    Number.isFinite(sideC) &&
    sideC > 0 &&
    Number.isFinite(angleA) &&
    Number.isFinite(angleB) &&
    angleC > 0 &&
    angleC < 180 &&
    sideA + sideB > sideC &&
    sideA + sideC > sideB &&
    sideB + sideC > sideA &&
    angleA > 0 &&
    angleB > 0;

  const C = { x: 0, y: 0 };
  const B = { x: sideA, y: 0 };
  const A = {
    x: sideB * cosC,
    y: sideB * Math.sin(radiansC),
  };

  const area = 0.5 * sideA * sideB * Math.sin(radiansC);

  const centroid = {
    x: (C.x + B.x + A.x) / 3,
    y: (C.y + B.y + A.y) / 3,
  };
  const outward = (point: { x: number; y: number }) => {
    const dx = point.x - centroid.x;
    const dy = point.y - centroid.y;
    const length = Math.hypot(dx, dy) || 1;
    return {
      x: point.x + (dx / length) * 1.1,
      y: point.y + (dy / length) * 1.1,
    };
  };

  const midpoint = (p: { x: number; y: number }, q: { x: number; y: number }) => ({
    x: (p.x + q.x) / 2,
    y: (p.y + q.y) / 2,
  });

  const sideALabel = outward(midpoint(C, B));
  const sideBLabel = outward(midpoint(C, A));
  const sideCLabel = outward(midpoint(A, B));
  const angleCLabel = {
    x: -0.8 * Math.cos(radiansC / 2),
    y: -0.8 * Math.sin(radiansC / 2),
  };

  const updateSideA = (next: number) =>
    setSideA(clamp(next, MIN_SIDE, MAX_SIDE));
  const updateSideB = (next: number) =>
    setSideB(clamp(next, MIN_SIDE, MAX_SIDE));
  const updateAngleC = (next: number) =>
    setAngleC(clamp(Math.round(next), MIN_ANGLE_C, MAX_ANGLE_C));

  const reset = () => {
    setSideA(INITIAL_SIDE_A);
    setSideB(INITIAL_SIDE_B);
    setAngleC(INITIAL_ANGLE_C);
  };

  const xMin = Math.min(-2, A.x - 2);
  const xMax = Math.max(sideA, A.x) + 2;
  const yMax = Math.max(sideB, 2) + 2;

  return (
    <LessonPage
      title="Sine and cosine rules"
      intro="Two sides and the angle between them fix a whole triangle. The cosine rule finds the third side, and the sine rule finds the other angles."
      level="grade-12"
      strand="trigonometry"
      plot={
        <PlotCard
          title="A triangle from two sides and an included angle"
          caption="Blue is the triangle. The base is side a, the rising side is side b, and the closing side is c. Purple dots mark the vertices."
          xMin={xMin}
          xMax={xMax}
          yMin={-2}
          yMax={yMax}
          xStep={2}
          yStep={2}
          xLabel="x (units)"
          yLabel="y (units)"
          onDrag={(x, y) => {
            const degrees = (Math.atan2(y, x) * 180) / Math.PI;
            updateAngleC(Math.abs(degrees));
          }}
          label={`A triangle with side a ${formatNumber(sideA, 1)}, side b ${formatNumber(sideB, 1)} and included angle C ${formatNumber(angleC, 0)} degrees. Side c is ${possible ? formatNumber(sideC, 2) : "not possible"}.`}
        >
          {({ toX, toY }) =>
            possible ? (
              <>
                <polygon
                  points={[C, B, A]
                    .map((point) => `${toX(point.x)},${toY(point.y)}`)
                    .join(" ")}
                  fill={DIAGRAM_COLORS.a}
                  fillOpacity={0.16}
                  stroke={DIAGRAM_COLORS.a}
                  strokeWidth={2.5}
                />
                {Math.abs(angleC - 90) < 0.5 && (
                  <path
                    d={`M${toX(0.5)} ${toY(0)} L${toX(0.5 + 0.5 * cosC)} ${toY(0.5 * Math.sin(radiansC))} L${toX(0.5 * cosC)} ${toY(0.5 * Math.sin(radiansC))}`}
                    fill="none"
                    stroke={DIAGRAM_COLORS.b}
                    strokeWidth={1.5}
                  />
                )}
                <circle cx={toX(C.x)} cy={toY(C.y)} r={5} fill={DIAGRAM_COLORS.c} />
                <circle cx={toX(B.x)} cy={toY(B.y)} r={5} fill={DIAGRAM_COLORS.c} />
                <circle cx={toX(A.x)} cy={toY(A.y)} r={5} fill={DIAGRAM_COLORS.c} />
                <text
                  x={toX(sideALabel.x)}
                  y={toY(sideALabel.y)}
                  textAnchor="middle"
                  fill="#f4f4f4"
                  fontSize={12}
                  fontFamily="var(--ui-font-mono)"
                >
                  a = {formatNumber(sideA, 1)}
                </text>
                <text
                  x={toX(sideBLabel.x)}
                  y={toY(sideBLabel.y)}
                  textAnchor="middle"
                  fill={DIAGRAM_COLORS.a}
                  fontSize={12}
                  fontFamily="var(--ui-font-mono)"
                >
                  b = {formatNumber(sideB, 1)}
                </text>
                <text
                  x={toX(sideCLabel.x)}
                  y={toY(sideCLabel.y)}
                  textAnchor="middle"
                  fill={DIAGRAM_COLORS.b}
                  fontSize={12}
                  fontFamily="var(--ui-font-mono)"
                >
                  c = {formatNumber(sideC, 2)}
                </text>
                <text
                  x={toX(angleCLabel.x)}
                  y={toY(angleCLabel.y)}
                  textAnchor="middle"
                  fill="#f4f4f4"
                  fontSize={12}
                  fontFamily="var(--ui-font-mono)"
                >
                  C = {formatNumber(angleC, 0)}°
                </text>
              </>
            ) : null
          }
        </PlotCard>
      }
      working={
        <>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
            <dt className="text-muted-foreground">Side a</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(sideA, 1)}
            </dd>
            <dt className="text-muted-foreground">Side b</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(sideB, 1)}
            </dd>
            <dt className="text-muted-foreground">Angle C</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(angleC, 0)} degrees
            </dd>
            <dt className="text-muted-foreground">Side c</dt>
            <dd className="text-right tabular-nums">
              {possible ? formatNumber(sideC, 2) : "not possible"}
            </dd>
            <dt className="text-muted-foreground">Angle A</dt>
            <dd className="text-right tabular-nums">
              {possible ? formatNumber(angleA, 1) : "not possible"}
            </dd>
            <dt className="text-muted-foreground">Angle B</dt>
            <dd className="text-right tabular-nums">
              {possible ? formatNumber(angleB, 1) : "not possible"}
            </dd>
            <dt className="text-muted-foreground">Area</dt>
            <dd className="text-right tabular-nums">{formatNumber(area, 2)}</dd>
          </dl>
          {possible ? (
            <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
              <p className="break-words">c^2 = a^2 + b^2 - 2ab cos C</p>
              <p className="break-words">
                c^2 = {formatNumber(sideA ** 2, 2)} +{" "}
                {formatNumber(sideB ** 2, 2)} -{" "}
                {formatNumber(2 * sideA * sideB * cosC, 2)} ={" "}
                {formatNumber(sideC ** 2, 2)}
              </p>
              <p className="break-words">c = {formatNumber(sideC, 2)}</p>
              <p className="break-words">
                a / sin A = c / sin C, so A = {formatNumber(angleA, 1)} degrees
              </p>
              <p className="break-words">
                B = 180 - {formatNumber(angleA, 1)} - {formatNumber(angleC, 0)} ={" "}
                {formatNumber(angleB, 1)} degrees
              </p>
              <p className="break-words">
                Area = 0.5 a b sin C = {formatNumber(area, 2)}
              </p>
            </div>
          ) : (
            <p className="text-xs leading-5 text-destructive">
              These values cannot form a triangle, so side c and the other
              angles are not drawn. Increase the included angle or change the
              sides.
            </p>
          )}
        </>
      }
      controls={
        <>
          <ValueControl
            label="Side a"
            value={sideA}
            min={MIN_SIDE}
            max={MAX_SIDE}
            step={0.1}
            onChange={updateSideA}
            unit="units"
          />
          <ValueControl
            label="Side b"
            value={sideB}
            min={MIN_SIDE}
            max={MAX_SIDE}
            step={0.1}
            onChange={updateSideB}
            unit="units"
          />
          <ValueControl
            label="Angle C"
            value={angleC}
            min={MIN_ANGLE_C}
            max={MAX_ANGLE_C}
            step={1}
            onChange={updateAngleC}
            decimals={0}
            unit="degrees"
          />
          <ResetButton onClick={reset} />
        </>
      }
      explanation={
        <LessonExplanation
          intro="The cosine rule finds the third side when you know two sides and the angle between them. The sine rule then links each remaining side to the angle opposite it."
          example={
            <>
              <p>
                Take sides a = 6 and b = 5 with an included angle C of 60
                degrees. The square of c is 36 + 25 - 2 x 6 x 5 x 0.5 = 31, so c
                is 5.57.
              </p>
              <p>
                With all three sides known, the cosine rule gives angle A as 68.9
                degrees. Angle B is the remainder, 180 - 68.9 - 60 = 51.1
                degrees, and the area is 0.5 x 6 x 5 x 0.866 = 12.99.
              </p>
            </>
          }
          formula="c^{2} = a^{2} + b^{2} - 2ab\cos C \qquad \frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}"
          tryThis={[
            "Set the angle C to 90 degrees. The cosine rule loses its correction term and c becomes the hypotenuse sqrt(36 + 25) = 7.81.",
            "Set side a and side b both to 5 with C at 60 degrees. The triangle becomes equilateral and every angle reads 60 degrees.",
            "Set the angle C to 170 degrees. Side c grows to about 10.96 while angle A falls to about 5.5 degrees and angle B to about 4.5 degrees.",
          ]}
        />
      }
    />
  );
};
