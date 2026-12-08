import type { ReactNode } from "react";

import type { FormulaId } from "../lib/formulas.ts";
import { DIAGRAM_COLORS } from "../lib/colors.ts";

const AXIS = "#8d8d8d";

const Grid = ({ step = 20 }: { step?: number }) => (
  <g stroke="#393939" strokeWidth={0.6}>
    {Array.from({ length: 9 }, (_, index) => (
      <line
        key={`v${index}`}
        x1={index * step}
        y1={0}
        x2={index * step}
        y2={100}
      />
    ))}
    {Array.from({ length: 6 }, (_, index) => (
      <line
        key={`h${index}`}
        x1={0}
        y1={index * step}
        x2={160}
        y2={index * step}
      />
    ))}
  </g>
);

const PythagorasPreview = () => (
  <g>
    <polygon
      points="50,80 100,80 50,40"
      fill={DIAGRAM_COLORS.edge}
      fillOpacity={0.1}
      stroke={DIAGRAM_COLORS.edge}
      strokeWidth={1.5}
    />
    <polygon
      points="50,80 100,80 100,130 50,130"
      fill={DIAGRAM_COLORS.a}
      fillOpacity={0.25}
      stroke={DIAGRAM_COLORS.a}
      strokeWidth={1.5}
    />
    <polygon
      points="50,80 50,40 0,40 0,80"
      fill={DIAGRAM_COLORS.b}
      fillOpacity={0.25}
      stroke={DIAGRAM_COLORS.b}
      strokeWidth={1.5}
    />
    <polygon
      points="100,80 50,40 10,95"
      fill={DIAGRAM_COLORS.c}
      fillOpacity={0.18}
      stroke={DIAGRAM_COLORS.c}
      strokeWidth={1.2}
      strokeDasharray="4 3"
    />
  </g>
);

const QuadraticPreview = () => {
  const points = Array.from({ length: 41 }, (_, index) => {
    const x = -4 + index * 0.2;
    const y = 0.7 * (x - 0.5) ** 2 - 3;
    return `${80 + x * 15},${45 - y * 13}`;
  }).join(" ");

  return (
    <g>
      <Grid />
      <line x1={10} y1={45} x2={150} y2={45} stroke={AXIS} strokeWidth={1} />
      <line x1={80} y1={8} x2={80} y2={92} stroke={AXIS} strokeWidth={1} />
      <polyline
        points={points}
        fill="none"
        stroke={DIAGRAM_COLORS.a}
        strokeWidth={2}
      />
      <circle cx={80 + 1.5 * 15} cy={45} r={3} fill={DIAGRAM_COLORS.c} />
      <circle cx={80 - 2.3 * 15} cy={45} r={3} fill={DIAGRAM_COLORS.c} />
    </g>
  );
};

const CirclePreview = () => (
  <g>
    <line x1={10} y1={50} x2={150} y2={50} stroke={AXIS} strokeWidth={1} />
    <line x1={80} y1={8} x2={80} y2={92} stroke={AXIS} strokeWidth={1} />
    <circle
      cx={80}
      cy={50}
      r={34}
      fill={DIAGRAM_COLORS.a}
      fillOpacity={0.2}
      stroke={DIAGRAM_COLORS.a}
      strokeWidth={2}
    />
    <line
      x1={80}
      y1={50}
      x2={114}
      y2={50}
      stroke={DIAGRAM_COLORS.c}
      strokeWidth={2}
    />
    <circle cx={80} cy={50} r={2.5} fill={DIAGRAM_COLORS.c} />
  </g>
);

const DistancePreview = () => (
  <g>
    <Grid />
    <polyline
      points="40,75 110,75 110,25"
      fill="none"
      stroke={DIAGRAM_COLORS.b}
      strokeWidth={1.5}
      strokeDasharray="5 3"
    />
    <line
      x1={40}
      y1={75}
      x2={110}
      y2={25}
      stroke={DIAGRAM_COLORS.a}
      strokeWidth={2.5}
    />
    <circle cx={40} cy={75} r={4.5} fill={DIAGRAM_COLORS.c} />
    <circle cx={110} cy={25} r={4.5} fill={DIAGRAM_COLORS.c} />
  </g>
);

const TrigPreview = () => {
  const points = Array.from({ length: 81 }, (_, index) => {
    const x = index * 2;
    const y = Math.sin((x / 160) * Math.PI * 2) * 28;
    return `${x},${50 - y}`;
  }).join(" ");

  return (
    <g>
      <line x1={0} y1={50} x2={110} y2={50} stroke={AXIS} strokeWidth={1} />
      <polyline
        points={points}
        fill="none"
        stroke={DIAGRAM_COLORS.a}
        strokeWidth={2}
      />
      <circle
        cx={134}
        cy={50}
        r={19}
        fill="none"
        stroke={DIAGRAM_COLORS.c}
        strokeWidth={1.5}
      />
      <line
        x1={134}
        y1={50}
        x2={148}
        y2={38}
        stroke={DIAGRAM_COLORS.c}
        strokeWidth={1.5}
      />
      <circle cx={148} cy={38} r={2.5} fill={DIAGRAM_COLORS.c} />
    </g>
  );
};

const LinePreview = () => (
  <g>
    <Grid />
    <line x1={10} y1={45} x2={150} y2={45} stroke={AXIS} strokeWidth={1} />
    <line x1={80} y1={8} x2={80} y2={92} stroke={AXIS} strokeWidth={1} />
    <line
      x1={16}
      y1={86}
      x2={144}
      y2={16}
      stroke={DIAGRAM_COLORS.a}
      strokeWidth={2.5}
    />
    <polyline
      points="70,60 110,60 110,40"
      fill="none"
      stroke={DIAGRAM_COLORS.b}
      strokeWidth={1.5}
    />
    <circle cx={70} cy={60} r={3} fill={DIAGRAM_COLORS.c} />
    <circle cx={110} cy={40} r={3} fill={DIAGRAM_COLORS.c} />
  </g>
);

const previews: Record<FormulaId, () => ReactNode> = {
  pythagoras: PythagorasPreview,
  quadratic: QuadraticPreview,
  circle: CirclePreview,
  distance: DistancePreview,
  trig: TrigPreview,
  line: LinePreview,
};

export const FormulaPreview = ({ id }: { id: FormulaId }) => {
  const Preview = previews[id];

  return (
    <svg
      viewBox="0 0 160 100"
      className="h-full w-full"
      role="img"
      aria-label={`${id} preview`}
      preserveAspectRatio="xMidYMid meet"
    >
      <rect width={160} height={100} fill="transparent" />
      <Preview />
    </svg>
  );
};
