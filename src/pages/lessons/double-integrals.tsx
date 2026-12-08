import { CurveLesson } from "../../components/curve-lesson.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

export const DoubleIntegrals = () => (
  <CurveLesson
    title="Double integrals over a region"
    intro="A double integral adds a surface value over a flat region. Change the surface and the rectangle and watch the total volume and the average value."
    level="uni-3"
    strand="multivariable"
    params={[
      { key: "a", label: "Base a", min: -2, max: 4, step: 0.1, initial: 2 },
      { key: "b", label: "x slope b", min: -2, max: 2, step: 0.1, initial: 0.5 },
      { key: "w", label: "Width w", min: 1, max: 5, step: 0.1, initial: 4 },
      { key: "h", label: "Height h", min: 1, max: 5, step: 0.1, initial: 3 },
    ]}
    build={({ a, b, w, h }) => {
      const value = a * w * h + (b * w * w * h) / 2;
      const area = w * h;
      const strips = 10;
      return {
        xMin: 0,
        xMax: w,
        yMin: 0,
        yMax: h,
        xStep: Math.max(1, Math.round(w / 4)),
        yStep: Math.max(1, Math.round(h / 4)),
        extra: ({ toX, toY }) => (
          <>
            {Array.from({ length: strips }, (_, index) => {
              const x1 = (index / strips) * w;
              const x2 = ((index + 1) / strips) * w;
              const sample = a + b * ((x1 + x2) / 2);
              const strength = Math.min(1, Math.abs(sample) / Math.max(1, Math.abs(a) + Math.abs(b) * w));
              return (
                <rect
                  key={index}
                  x={toX(x1)}
                  y={toY(h)}
                  width={toX(x2) - toX(x1)}
                  height={toY(0) - toY(h)}
                  fill={sample >= 0 ? DIAGRAM_COLORS.a : DIAGRAM_COLORS.c}
                  fillOpacity={0.15 + strength * 0.55}
                />
              );
            })}
            <rect
              x={toX(0)}
              y={toY(h)}
              width={toX(w) - toX(0)}
              height={toY(0) - toY(h)}
              fill="none"
              stroke={DIAGRAM_COLORS.b}
              strokeWidth={2}
            />
          </>
        ),
        plotTitle: "The rectangle and the surface values",
        caption: "The rectangle is split into vertical strips. Blue strips have a positive surface value and purple strips have a negative one; darker means a larger size.",
        plotLabel: `The double integral of ${formatNumber(a, 1)} plus ${formatNumber(b, 1)} x over a rectangle ${formatNumber(w, 1)} by ${formatNumber(h, 1)}. The total is ${formatNumber(value, 2)}.`,
        rows: [
          { label: "Region area", value: formatNumber(area, 2) },
          { label: "Double integral", value: formatNumber(value, 2) },
          { label: "Average value", value: formatNumber(value / area, 2) },
          { label: "f at origin", value: formatNumber(a, 2) },
        ],
        steps: (
          <>
            <p className="break-words">
              The inner integral with respect to y gives (a + b x) h.
            </p>
            <p className="break-words">
              The outer integral from 0 to {formatNumber(w, 1)} gives a w h + b w² h / 2.
            </p>
            <p className="break-words">
              = {formatNumber(a, 1)} x {formatNumber(w, 1)} x {formatNumber(h, 1)} + {formatNumber(b, 1)} x {formatNumber(w * w * h / 2, 2)} = {formatNumber(value, 2)}
            </p>
            <p className="break-words">
              Average value = total / area = {formatNumber(value / area, 2)}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <>
        <p className="text-sm leading-5 text-muted-foreground">
          A double integral adds up a value at every point in a flat region. If
          the value is a height, the integral is a volume. Dividing by the area
          gives the average height.
        </p>
        <p className="text-sm leading-5 text-muted-foreground">
          Double integrals find mass from density, charge from charge density
          and total rainfall from a map of rates.
        </p>
      </>
    }
  />
);
