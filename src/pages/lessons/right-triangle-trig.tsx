import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

const DEGREES_TO_RADIANS = Math.PI / 180;

export const RightTriangleTrig = () => (
  <CurveLesson
    title="Right-triangle trigonometry"
    intro="In a right triangle, an angle fixes the ratios of the sides. Change the angle or the base and watch sine, cosine and tangent come out of the same triangle."
    level="grade-10"
    strand="trigonometry"
    params={[
      { key: "angle", label: "Angle theta", min: 10, max: 75, step: 1, initial: 35, decimals: 0, unit: "degrees" },
      { key: "adjacent", label: "Adjacent side", min: 1, max: 10, step: 0.1, initial: 4, unit: "units" },
    ]}
    build={({ angle, adjacent }) => {
      const radians = angle * DEGREES_TO_RADIANS;
      const opposite = adjacent * Math.tan(radians);
      const hypotenuse = adjacent / Math.cos(radians);
      const sin = Math.sin(radians);
      const cos = Math.cos(radians);
      const tan = Math.tan(radians);
      return {
        xMin: 0,
        xMax: Math.max(6, adjacent * 1.3),
        yMin: 0,
        yMax: Math.max(4, opposite * 1.15),
        xStep: 1,
        yStep: 1,
        xLabel: "Adjacent side (units)",
        yLabel: "Opposite side (units)",
        extra: ({ toX, toY }) => (
          <>
            <polygon
              points={`${toX(0)},${toY(0)} ${toX(adjacent)},${toY(0)} ${toX(adjacent)},${toY(opposite)}`}
              fill={DIAGRAM_COLORS.a}
              fillOpacity={0.16}
              stroke={DIAGRAM_COLORS.a}
              strokeWidth={2}
            />
            <path
              d={`M${toX(adjacent - 0.5)},${toY(0)} L${toX(adjacent - 0.5)},${toY(0.5)} L${toX(adjacent)},${toY(0.5)}`}
              fill="none"
              stroke={DIAGRAM_COLORS.b}
              strokeWidth={1.5}
            />
            <path
              d={`M${toX(Math.min(1.4, adjacent * 0.35))},${toY(0)} A${toX(Math.min(1.4, adjacent * 0.35)) - toX(0)} ${toY(0) - toY(Math.min(1.4, adjacent * 0.35))} 0 0 0 ${toX(Math.min(1.4, adjacent * 0.35) * Math.cos(radians))},${toY(Math.min(1.4, adjacent * 0.35) * Math.sin(radians))}`}
              fill="none"
              stroke={DIAGRAM_COLORS.b}
              strokeWidth={1.5}
            />
            <circle cx={toX(adjacent)} cy={toY(opposite)} r={4.5} fill={DIAGRAM_COLORS.c} />
          </>
        ),
        plotTitle: "A right triangle for the chosen angle",
        caption: "Blue is the triangle. The purple dot is the top corner. The green square marks the right angle and the green arc marks the angle theta at the base.",
        plotLabel: `A right triangle with adjacent side ${formatNumber(adjacent, 1)} and angle ${formatNumber(angle, 0)} degrees. The opposite side is ${formatNumber(opposite, 2)} and the hypotenuse is ${formatNumber(hypotenuse, 2)}.`,
        rows: [
          { label: "Angle theta", value: `${formatNumber(angle, 0)} degrees` },
          { label: "Adjacent", value: formatNumber(adjacent, 1) },
          { label: "Opposite", value: formatNumber(opposite, 2) },
          { label: "Hypotenuse", value: formatNumber(hypotenuse, 2) },
          { label: "sin theta", value: formatNumber(sin, 2) },
          { label: "cos theta", value: formatNumber(cos, 2) },
          { label: "tan theta", value: formatNumber(tan, 2) },
        ],
        steps: (
          <>
            <p className="break-words">
              Opposite = adjacent x tan(theta) = {formatNumber(adjacent, 1)} x {formatNumber(tan, 2)} = {formatNumber(opposite, 2)}
            </p>
            <p className="break-words">
              Hypotenuse = adjacent / cos(theta) = {formatNumber(adjacent, 1)} / {formatNumber(cos, 2)} = {formatNumber(hypotenuse, 2)}
            </p>
            <p className="break-words">
              sin = opposite / hypotenuse = {formatNumber(sin, 2)}, cos = adjacent / hypotenuse = {formatNumber(cos, 2)}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="In a right triangle, sine, cosine and tangent are fixed ratios between the sides. The angle sets all three ratios at once."
        example={
          <>
            <p>
              Take an angle of 35 degrees and an adjacent side of 4. The
              opposite side is 4 x tan 35 = 2.80 and the hypotenuse is 4 / cos 35
              = 4.88.
            </p>
            <p>
              Take an angle of 60 degrees and an adjacent side of 5. The
              opposite side grows to 8.66 and the hypotenuse to 10.00, while
              sine rises to 0.87.
            </p>
          </>
        }
        formula="\sin\theta=\frac{\text{opposite}}{\text{hypotenuse}},\quad \cos\theta=\frac{\text{adjacent}}{\text{hypotenuse}},\quad \tan\theta=\frac{\text{opposite}}{\text{adjacent}}"
        tryThis={[
          "Set the angle to 45 and the adjacent side to 4. The opposite side equals the adjacent side, so tangent reads 1.00.",
          "Set the angle to 10 with the same side. The opposite side shrinks to 0.71 and sine falls to 0.17.",
          "Set the angle to 75. The opposite side jumps to 14.93 and tangent climbs to 3.73, so the triangle gets tall and thin.",
        ]}
      />
    }
  />
);
