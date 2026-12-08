import { DIAGRAM_COLORS } from "../lib/colors.ts";
import { formatNumber } from "../lib/geometry.ts";
import { Card } from "./card.tsx";

type Props = { slope: number; intercept: number };

const SIZE = 420;
const PAD = 30;
const MIN = -10;
const MAX = 10;

const toPxX = (x: number) => PAD + ((x - MIN) / (MAX - MIN)) * (SIZE - PAD * 2);
const toPxY = (y: number) =>
  PAD + ((MAX - y) / (MAX - MIN)) * (SIZE - PAD * 2);

const inside = (value: number) =>
  value >= MIN - 1e-9 && value <= MAX + 1e-9;

const clipLine = (slope: number, intercept: number) => {
  const points: { x: number; y: number }[] = [];
  const add = (x: number, y: number) => {
    if (!inside(x) || !inside(y)) return;
    if (points.some((point) => Math.abs(point.x - x) < 1e-6)) return;
    points.push({ x, y });
  };

  add(MIN, slope * MIN + intercept);
  add(MAX, slope * MAX + intercept);
  if (slope !== 0) {
    add((MIN - intercept) / slope, MIN);
    add((MAX - intercept) / slope, MAX);
  }
  points.sort((first, second) => first.x - second.x);
  return [points[0], points[points.length - 1]];
};

const findTriangleStart = (slope: number, intercept: number) => {
  const ideal = slope === 0 ? 0 : (-intercept - slope / 2) / slope;
  const candidates = Array.from({ length: 21 }, (_, index) => MIN + index).sort(
    (first, second) =>
      Math.abs(first - ideal) - Math.abs(second - ideal),
  );

  return (
    candidates.find((x) => {
      const y0 = slope * x + intercept;
      const y1 = slope * (x + 1) + intercept;
      return inside(y0) && inside(y1);
    }) ?? 0
  );
};

export const LineVisualizer = ({ slope, intercept }: Props) => {
  const [first, last] = clipLine(slope, intercept);
  const x0 = findTriangleStart(slope, intercept);
  const y0 = slope * x0 + intercept;
  const x1 = x0 + 1;
  const y1 = slope * x1 + intercept;

  return (
    <Card className="flex flex-col gap-2">
      <h3>Line and rise over run</h3>
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="block h-auto w-full"
        role="img"
        aria-label={`Line with slope ${formatNumber(slope, 1)} and intercept ${formatNumber(intercept, 1)}. The rise over run triangle runs 1 unit across.`}
      >
        <rect width={SIZE} height={SIZE} fill="transparent" />
        <g stroke="#393939" strokeWidth={1}>
          {Array.from({ length: 21 }, (_, index) => {
            const value = MIN + index;
            return (
              <g key={index}>
                <line
                  x1={toPxX(value)}
                  y1={PAD}
                  x2={toPxX(value)}
                  y2={SIZE - PAD}
                />
                <line
                  x1={PAD}
                  y1={toPxY(value)}
                  x2={SIZE - PAD}
                  y2={toPxY(value)}
                />
              </g>
            );
          })}
        </g>
        <line
          x1={PAD}
          y1={toPxY(0)}
          x2={SIZE - PAD}
          y2={toPxY(0)}
          stroke="#8d8d8d"
          strokeWidth={1.5}
        />
        <line
          x1={toPxX(0)}
          y1={PAD}
          x2={toPxX(0)}
          y2={SIZE - PAD}
          stroke="#8d8d8d"
          strokeWidth={1.5}
        />

        <line
          x1={toPxX(first.x)}
          y1={toPxY(first.y)}
          x2={toPxX(last.x)}
          y2={toPxY(last.y)}
          stroke={DIAGRAM_COLORS.a}
          strokeWidth={3}
        />
        <polyline
          points={`${toPxX(x0)},${toPxY(y0)} ${toPxX(x1)},${toPxY(y0)} ${toPxX(x1)},${toPxY(y1)}`}
          fill="none"
          stroke={DIAGRAM_COLORS.b}
          strokeWidth={1.5}
          strokeDasharray="6 4"
        />
        <circle cx={toPxX(x0)} cy={toPxY(y0)} r={5} fill={DIAGRAM_COLORS.c} />
        <circle cx={toPxX(x1)} cy={toPxY(y1)} r={5} fill={DIAGRAM_COLORS.c} />
      </svg>
      <p className="text-xs text-muted-foreground">
        The dashed triangle runs 1 unit across. Its height is the slope. The
        line stops at the edge of the grid.
      </p>
    </Card>
  );
};
