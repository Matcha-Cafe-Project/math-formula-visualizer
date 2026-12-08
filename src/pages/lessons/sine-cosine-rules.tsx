import { useState } from "react";

import { LessonPage } from "../../components/lesson-page.tsx";
import { PlotCard } from "../../components/plot.tsx";
import { ValueControl } from "../../components/value-control.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const DEGREES_TO_RADIANS = Math.PI / 180;
const RADIANS_TO_DEGREES = 180 / Math.PI;

export const SineCosineRules = () => {
  const [sideA, setSideA] = useState(6);
  const [sideB, setSideB] = useState(5);
  const [angleC, setAngleC] = useState(60);

  const radiansC = angleC * DEGREES_TO_RADIANS;
  const sideC = Math.sqrt(
    sideA ** 2 + sideB ** 2 - 2 * sideA * sideB * Math.cos(radiansC),
  );

  const C = { x: 0, y: 0 };
  const B = { x: sideA, y: 0 };
  const A = {
    x: sideB * Math.cos(radiansC),
    y: sideB * Math.sin(radiansC),
  };

  const ratio = Math.min(1, Math.max(-1, (sideA * Math.sin(radiansC)) / sideC));
  const angleA = Math.asin(ratio) * RADIANS_TO_DEGREES;
  const angleB = 180 - angleA - angleC;
  const area = 0.5 * sideA * sideB * Math.sin(radiansC);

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
          label={`A triangle with side a ${formatNumber(sideA, 1)}, side b ${formatNumber(sideB, 1)} and included angle C ${formatNumber(angleC, 0)} degrees. Side c is ${formatNumber(sideC, 2)}.`}
        >
          {({ toX, toY }) => (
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
              <circle cx={toX(C.x)} cy={toY(C.y)} r={5} fill={DIAGRAM_COLORS.c} />
              <circle cx={toX(B.x)} cy={toY(B.y)} r={5} fill={DIAGRAM_COLORS.c} />
              <circle cx={toX(A.x)} cy={toY(A.y)} r={5} fill={DIAGRAM_COLORS.c} />
            </>
          )}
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
              {formatNumber(sideC, 2)}
            </dd>
            <dt className="text-muted-foreground">Angle A</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(angleA, 1)} degrees
            </dd>
            <dt className="text-muted-foreground">Angle B</dt>
            <dd className="text-right tabular-nums">
              {formatNumber(angleB, 1)} degrees
            </dd>
            <dt className="text-muted-foreground">Area</dt>
            <dd className="text-right tabular-nums">{formatNumber(area, 2)}</dd>
          </dl>
          <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
            <p className="break-words">
              c^2 = a^2 + b^2 - 2ab cos C
            </p>
            <p className="break-words">
              c^2 = {formatNumber(sideA ** 2, 2)} + {formatNumber(sideB ** 2, 2)}{" "}
              - {formatNumber(2 * sideA * sideB * Math.cos(radiansC), 2)} ={" "}
              {formatNumber(sideC ** 2, 2)}
            </p>
            <p className="break-words">
              c = {formatNumber(sideC, 2)}
            </p>
            <p className="break-words">
              sin A / a = sin C / c, so A = {formatNumber(angleA, 1)} degrees
            </p>
            <p className="break-words">
              B = 180 - {formatNumber(angleA, 1)} - {formatNumber(angleC, 0)} ={" "}
              {formatNumber(angleB, 1)} degrees
            </p>
            <p className="break-words">
              Area = 0.5 a b sin C = {formatNumber(area, 2)}
            </p>
          </div>
        </>
      }
      controls={
        <>
          <ValueControl
            label="Side a"
            value={sideA}
            min={1}
            max={10}
            step={0.1}
            onChange={setSideA}
          />
          <ValueControl
            label="Side b"
            value={sideB}
            min={1}
            max={10}
            step={0.1}
            onChange={setSideB}
          />
          <ValueControl
            label="Angle C"
            value={angleC}
            min={10}
            max={170}
            step={1}
            onChange={setAngleC}
            decimals={0}
          />
        </>
      }
      explanation={
        <>
          <p className="text-sm leading-5 text-muted-foreground">
            The cosine rule is the Pythagorean theorem with a correction for
            angles that are not right angles. The sine rule compares each side
            with the angle opposite it.
          </p>
          <p className="text-sm leading-5 text-muted-foreground">
            Surveyors, navigators and engineers use these rules to measure
            distances they cannot reach directly, such as across a river or
            between two landmarks.
          </p>
        </>
      }
    />
  );
};
