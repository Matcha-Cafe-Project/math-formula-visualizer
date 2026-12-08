import { DIAGRAM_COLORS } from "../lib/colors.ts";
import { formatLength } from "../lib/geometry.ts";
import { Card } from "./card.tsx";

type Props = { radius: number };

const WIDTH = 360;
const HEIGHT = 320;
const CENTER = { x: WIDTH / 2, y: HEIGHT / 2 };
const WORLD = 55;
const SCALE = (Math.min(WIDTH, HEIGHT) - 40) / (WORLD * 2);

export const CircleVisualizer = ({ radius }: Props) => {
  const r = radius * SCALE;

  return (
    <Card className="flex flex-col gap-2">
      <h3>Circle</h3>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="block h-auto w-full"
        role="img"
        aria-label={`Circle with radius ${formatLength(radius)} drawn to scale inside a 55 unit box.`}
      >
        <rect width={WIDTH} height={HEIGHT} fill="transparent" />
        <g stroke="#393939" strokeWidth={1}>
          {Array.from({ length: 11 }, (_, index) => {
            const offset = -50 + index * 10;
            return (
              <line
                key={`v${index}`}
                x1={CENTER.x + offset * SCALE}
                y1={CENTER.y - WORLD * SCALE}
                x2={CENTER.x + offset * SCALE}
                y2={CENTER.y + WORLD * SCALE}
              />
            );
          })}
          {Array.from({ length: 11 }, (_, index) => {
            const offset = -50 + index * 10;
            return (
              <line
                key={`h${index}`}
                x1={CENTER.x - WORLD * SCALE}
                y1={CENTER.y + offset * SCALE}
                x2={CENTER.x + WORLD * SCALE}
                y2={CENTER.y + offset * SCALE}
              />
            );
          })}
        </g>
        <line
          x1={CENTER.x - WORLD * SCALE}
          y1={CENTER.y}
          x2={CENTER.x + WORLD * SCALE}
          y2={CENTER.y}
          stroke="#8d8d8d"
          strokeWidth={1.5}
        />
        <line
          x1={CENTER.x}
          y1={CENTER.y - WORLD * SCALE}
          x2={CENTER.x}
          y2={CENTER.y + WORLD * SCALE}
          stroke="#8d8d8d"
          strokeWidth={1.5}
        />
        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={r}
          fill={DIAGRAM_COLORS.a}
          fillOpacity={0.18}
          stroke={DIAGRAM_COLORS.a}
          strokeWidth={2.5}
        />
        <line
          x1={CENTER.x}
          y1={CENTER.y}
          x2={CENTER.x + r}
          y2={CENTER.y}
          stroke={DIAGRAM_COLORS.c}
          strokeWidth={2}
        />
        <circle cx={CENTER.x} cy={CENTER.y} r={3} fill={DIAGRAM_COLORS.c} />
      </svg>
      <p className="text-xs text-muted-foreground">
        The purple radius runs from the centre. The circle keeps its true size
        against a fixed 10-unit grid, so a larger radius fills more of the box.
      </p>
    </Card>
  );
};
