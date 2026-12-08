import { DIAGRAM_COLORS } from "../lib/colors.ts";
import { formatNumber } from "../lib/geometry.ts";
import { Card } from "./card.tsx";

type Props = {
  amplitude: number;
  frequency: number;
  phase: number;
};

const WIDTH = 560;
const HEIGHT = 320;
const PLOT = { left: 24, right: 344, top: 24, bottom: 296 };
const CIRCLE = { x: 460, y: 160, r: 88 };
const Y_MAX = 5.5;

const toX = (degrees: number) =>
  PLOT.left + ((degrees + 360) / 720) * (PLOT.right - PLOT.left);
const toY = (value: number) =>
  (PLOT.top + PLOT.bottom) / 2 - (value / Y_MAX) * ((PLOT.bottom - PLOT.top) / 2);

export const TrigVisualizer = ({ amplitude, frequency, phase }: Props) => {
  const samples = Array.from({ length: 361 }, (_, index) => {
    const degrees = -360 + index * 2;
    const radians = ((frequency * degrees + phase) * Math.PI) / 180;
    return { degrees, sin: amplitude * Math.sin(radians) };
  });

  const sinPath = samples
    .map(
      (sample, index) =>
        `${index === 0 ? "M" : "L"}${toX(sample.degrees)},${toY(sample.sin)}`,
    )
    .join(" ");

  const cosPath = samples
    .map((sample, index) => {
      const radians = ((frequency * sample.degrees + phase) * Math.PI) / 180;
      return `${index === 0 ? "M" : "L"}${toX(sample.degrees)},${toY(amplitude * Math.cos(radians))}`;
    })
    .join(" ");

  const theta = (phase * Math.PI) / 180;
  const point = {
    x: CIRCLE.x + Math.cos(theta) * CIRCLE.r,
    y: CIRCLE.y - Math.sin(theta) * CIRCLE.r,
  };
  const arcEnd = {
    x: CIRCLE.x + Math.cos(theta) * 34,
    y: CIRCLE.y - Math.sin(theta) * 34,
  };
  const sweep = phase >= 0 ? 0 : 1;

  return (
    <Card className="flex flex-col gap-2">
      <h3>Curves and unit circle</h3>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="block h-auto w-full"
        role="img"
        aria-label={`Sine and cosine curves with amplitude ${formatNumber(amplitude, 1)}, frequency ${formatNumber(frequency, 1)} and phase ${formatNumber(phase, 0)} degrees. The unit circle shows the phase angle.`}
      >
        <rect width={WIDTH} height={HEIGHT} fill="transparent" />
        <g stroke="#393939" strokeWidth={1}>
          {Array.from({ length: 9 }, (_, index) => {
            const degrees = -360 + index * 90;
            return (
              <line
                key={`v${index}`}
                x1={toX(degrees)}
                y1={PLOT.top}
                x2={toX(degrees)}
                y2={PLOT.bottom}
              />
            );
          })}
          {Array.from({ length: 5 }, (_, index) => {
            const value = -4 + index * 2;
            return (
              <line
                key={`h${index}`}
                x1={PLOT.left}
                y1={toY(value)}
                x2={PLOT.right}
                y2={toY(value)}
              />
            );
          })}
        </g>
        <line
          x1={PLOT.left}
          y1={toY(0)}
          x2={PLOT.right}
          y2={toY(0)}
          stroke="#8d8d8d"
          strokeWidth={1.5}
        />
        <line
          x1={toX(0)}
          y1={PLOT.top}
          x2={toX(0)}
          y2={PLOT.bottom}
          stroke="#8d8d8d"
          strokeWidth={1.5}
        />
        <path d={cosPath} fill="none" stroke={DIAGRAM_COLORS.b} strokeWidth={2} />
        <path d={sinPath} fill="none" stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />

        <circle
          cx={CIRCLE.x}
          cy={CIRCLE.y}
          r={CIRCLE.r}
          fill="none"
          stroke="#8d8d8d"
          strokeWidth={1.5}
        />
        <line
          x1={CIRCLE.x - CIRCLE.r}
          y1={CIRCLE.y}
          x2={CIRCLE.x + CIRCLE.r}
          y2={CIRCLE.y}
          stroke="#393939"
          strokeWidth={1}
        />
        <line
          x1={CIRCLE.x}
          y1={CIRCLE.y - CIRCLE.r}
          x2={CIRCLE.x}
          y2={CIRCLE.y + CIRCLE.r}
          stroke="#393939"
          strokeWidth={1}
        />
        <line
          x1={CIRCLE.x}
          y1={CIRCLE.y}
          x2={point.x}
          y2={point.y}
          stroke={DIAGRAM_COLORS.c}
          strokeWidth={2}
        />
        <path
          d={`M ${CIRCLE.x + 34} ${CIRCLE.y} A 34 34 0 0 ${sweep} ${arcEnd.x} ${arcEnd.y}`}
          fill="none"
          stroke={DIAGRAM_COLORS.c}
          strokeWidth={1.5}
        />
        <circle cx={point.x} cy={point.y} r={5} fill={DIAGRAM_COLORS.c} />
      </svg>
      <p className="text-xs text-muted-foreground">
        Blue is sine, green is cosine over -360 to 360 degrees. The purple ray
        and dot show the phase angle on the unit circle.
      </p>
    </Card>
  );
};
