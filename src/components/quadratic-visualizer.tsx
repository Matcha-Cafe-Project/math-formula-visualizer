import { DIAGRAM_COLORS } from "../lib/colors.ts";
import { formatNumber } from "../lib/geometry.ts";
import { Card } from "./card.tsx";

type Props = { a: number; b: number; c: number };

const WIDTH = 480;
const HEIGHT = 320;
const PAD = 32;
const X_MIN = -10;
const X_MAX = 10;

export const QuadraticVisualizer = ({ a, b, c }: Props) => {
  const samples = Array.from({ length: 241 }, (_, index) => {
    const x = X_MIN + (index / 240) * (X_MAX - X_MIN);
    return { x, y: a * x * x + b * x + c };
  });

  const discriminant = b * b - 4 * a * c;
  const vertexX = -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;

  const values = [...samples.map((sample) => sample.y), vertexY, 0];
  const rawMin = Math.min(...values, 0);
  const rawMax = Math.max(...values, 0);
  const span = Math.max(4, rawMax - rawMin);
  const yMin = rawMin - span * 0.12;
  const yMax = rawMax + span * 0.12;

  const toX = (x: number) =>
    PAD + ((x - X_MIN) / (X_MAX - X_MIN)) * (WIDTH - PAD * 2);
  const toY = (y: number) =>
    PAD + ((yMax - y) / (yMax - yMin)) * (HEIGHT - PAD * 2);

  const path = samples
    .map((sample, index) => `${index === 0 ? "M" : "L"}${toX(sample.x)},${toY(sample.y)}`)
    .join(" ");

  const roots =
    discriminant >= 0
      ? [
          (-b - Math.sqrt(discriminant)) / (2 * a),
          (-b + Math.sqrt(discriminant)) / (2 * a),
        ]
      : [];

  return (
    <Card className="flex flex-col gap-2">
      <h3>Parabola</h3>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="block h-auto w-full"
        role="img"
        aria-label={`Parabola for a ${formatNumber(a, 1)}, b ${formatNumber(b, 1)}, c ${formatNumber(c, 1)}. ${discriminant < 0 ? "No real roots" : discriminant === 0 ? "One double root" : "Two real roots"}.`}
      >
        <rect width={WIDTH} height={HEIGHT} fill="transparent" />
        <g stroke="#393939" strokeWidth={1}>
          {Array.from({ length: 11 }, (_, index) => {
            const x = X_MIN + index * 2;
            return (
              <line
                key={`v${index}`}
                x1={toX(x)}
                y1={PAD}
                x2={toX(x)}
                y2={HEIGHT - PAD}
              />
            );
          })}
          {Array.from({ length: 9 }, (_, index) => {
            const y = yMin + (index / 8) * (yMax - yMin);
            return (
              <line
                key={`h${index}`}
                x1={PAD}
                y1={toY(y)}
                x2={WIDTH - PAD}
                y2={toY(y)}
              />
            );
          })}
        </g>
        {yMin <= 0 && yMax >= 0 && (
          <line
            x1={PAD}
            y1={toY(0)}
            x2={WIDTH - PAD}
            y2={toY(0)}
            stroke="#8d8d8d"
            strokeWidth={1.5}
          />
        )}
        <line
          x1={toX(0)}
          y1={PAD}
          x2={toX(0)}
          y2={HEIGHT - PAD}
          stroke="#8d8d8d"
          strokeWidth={1.5}
        />
        <path d={path} fill="none" stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />

        {roots
          .filter((root) => root >= X_MIN && root <= X_MAX)
          .map((root, index) => (
            <circle
              key={`root${index}`}
              cx={toX(root)}
              cy={toY(0)}
              r={5}
              fill={DIAGRAM_COLORS.c}
              stroke="#161616"
              strokeWidth={1.5}
            />
          ))}
        <circle
          cx={toX(vertexX)}
          cy={toY(vertexY)}
          r={4}
          fill={DIAGRAM_COLORS.b}
        />

      </svg>
      <p className="text-xs text-muted-foreground">
        Blue curve, purple roots, green vertex. The x axis runs from -10 to 10,
        and the y axis rescales to fit the curve.
      </p>
    </Card>
  );
};
