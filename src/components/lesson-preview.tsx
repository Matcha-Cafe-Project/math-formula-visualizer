import type { ReactNode } from "react";

import { DIAGRAM_COLORS } from "../lib/colors.ts";
import type { Strand } from "../lib/curriculum.ts";

const AXIS = "#8d8d8d";
const GRID = "#393939";

const Grid = () => (
  <g stroke={GRID} strokeWidth={0.6}>
    {Array.from({ length: 9 }, (_, index) => (
      <line key={`v${index}`} x1={index * 20} y1={0} x2={index * 20} y2={100} />
    ))}
    {Array.from({ length: 6 }, (_, index) => (
      <line key={`h${index}`} x1={0} y1={index * 20} x2={160} y2={index * 20} />
    ))}
  </g>
);

const curve = (fn: (x: number) => number, from = 0, to = 160, steps = 60) =>
  Array.from({ length: steps + 1 }, (_, index) => {
    const x = from + (index / steps) * (to - from);
    return `${index === 0 ? "M" : "L"}${x.toFixed(2)},${fn(x).toFixed(2)}`;
  }).join(" ");

const previews: Record<string, ReactNode> = {
  "linear-equations": (
    <g>
      <Grid />
      <line x1={8} y1={50} x2={152} y2={50} stroke={AXIS} strokeWidth={1} />
      <line x1={80} y1={6} x2={80} y2={94} stroke={AXIS} strokeWidth={1} />
      <line x1={12} y1={88} x2={148} y2={18} stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <circle cx={80} cy={53} r={4} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  "volume-surface-area": (
    <g>
      <polygon points="24,70 24,40 58,28 58,58" fill={DIAGRAM_COLORS.a} fillOpacity={0.22} stroke={DIAGRAM_COLORS.a} strokeWidth={1.5} />
      <polygon points="24,70 58,58 92,70 58,82" fill={DIAGRAM_COLORS.a} fillOpacity={0.12} stroke={DIAGRAM_COLORS.a} strokeWidth={1.5} />
      <polygon points="58,58 58,28 92,40 92,70" fill={DIAGRAM_COLORS.a} fillOpacity={0.3} stroke={DIAGRAM_COLORS.a} strokeWidth={1.5} />
      <ellipse cx={120} cy={46} rx={18} ry={7} fill="none" stroke={DIAGRAM_COLORS.b} strokeWidth={1.5} />
      <line x1={102} y1={46} x2={102} y2={76} stroke={DIAGRAM_COLORS.b} strokeWidth={1.5} />
      <line x1={138} y1={46} x2={138} y2={76} stroke={DIAGRAM_COLORS.b} strokeWidth={1.5} />
      <path d="M102 76 A18 7 0 0 0 138 76" fill="none" stroke={DIAGRAM_COLORS.b} strokeWidth={1.5} />
      <circle cx={120} cy={46} r={3} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  "arc-length-sector": (
    <g>
      <line x1={8} y1={50} x2={152} y2={50} stroke={AXIS} strokeWidth={1} />
      <line x1={80} y1={6} x2={80} y2={94} stroke={AXIS} strokeWidth={1} />
      <path d="M80 50 L128 50 A48 48 0 0 0 104 8.4 Z" fill={DIAGRAM_COLORS.a} fillOpacity={0.22} stroke={DIAGRAM_COLORS.a} strokeWidth={1.5} />
      <circle cx={80} cy={50} r={48} fill="none" stroke={DIAGRAM_COLORS.c} strokeWidth={1} strokeDasharray="3 3" />
      <circle cx={80} cy={50} r={3} fill={DIAGRAM_COLORS.c} />
      <circle cx={104} cy={8.4} r={3.5} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  "quadratic-factoring": (
    <g>
      <Grid />
      <line x1={8} y1={60} x2={152} y2={60} stroke={AXIS} strokeWidth={1} />
      <line x1={80} y1={6} x2={80} y2={94} stroke={AXIS} strokeWidth={1} />
      <path d={curve((x) => 82 - 0.007 * (x - 80) ** 2)} fill="none" stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <circle cx={46} cy={60} r={4} fill={DIAGRAM_COLORS.c} />
      <circle cx={114} cy={60} r={4} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  "simultaneous-equations": (
    <g>
      <Grid />
      <line x1={8} y1={50} x2={152} y2={50} stroke={AXIS} strokeWidth={1} />
      <line x1={80} y1={6} x2={80} y2={94} stroke={AXIS} strokeWidth={1} />
      <line x1={10} y1={84} x2={150} y2={18} stroke={DIAGRAM_COLORS.a} strokeWidth={2} />
      <line x1={10} y1={22} x2={150} y2={82} stroke={DIAGRAM_COLORS.b} strokeWidth={2} />
      <circle cx={80} cy={51} r={4.5} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  "function-transformations": (
    <g>
      <Grid />
      <line x1={8} y1={62} x2={152} y2={62} stroke={AXIS} strokeWidth={1} />
      <line x1={70} y1={6} x2={70} y2={94} stroke={AXIS} strokeWidth={1} />
      <path d={curve((x) => 76 - 0.02 * (x - 60) ** 2)} fill="none" stroke={DIAGRAM_COLORS.b} strokeWidth={2} strokeDasharray="5 3" />
      <path d={curve((x) => 52 - 0.02 * (x - 100) ** 2)} fill="none" stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <circle cx={100} cy={52} r={4} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  "unit-circle-radians": (
    <g>
      <line x1={8} y1={50} x2={152} y2={50} stroke={AXIS} strokeWidth={1} />
      <line x1={80} y1={6} x2={80} y2={94} stroke={AXIS} strokeWidth={1} />
      <circle cx={80} cy={50} r={36} fill="none" stroke={DIAGRAM_COLORS.b} strokeWidth={1.5} />
      <line x1={80} y1={50} x2={105} y2={24} stroke={DIAGRAM_COLORS.c} strokeWidth={2} />
      <path d="M110 50 A30 30 0 0 0 102 30" fill="none" stroke={DIAGRAM_COLORS.c} strokeWidth={1.5} />
      <circle cx={105} cy={24} r={4} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  "inverse-functions": (
    <g>
      <Grid />
      <line x1={8} y1={50} x2={152} y2={50} stroke={AXIS} strokeWidth={1} />
      <line x1={80} y1={6} x2={80} y2={94} stroke={AXIS} strokeWidth={1} />
      <line x1={12} y1={88} x2={148} y2={12} stroke={DIAGRAM_COLORS.b} strokeWidth={1} strokeDasharray="4 3" />
      <path d={curve((x) => 92 - 0.006 * (x - 30) ** 2, 18, 142)} fill="none" stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <circle cx={112} cy={36} r={4} fill={DIAGRAM_COLORS.c} />
      <circle cx={36} cy={64} r={4} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  "sine-cosine-rules": (
    <g>
      <polygon points="24,82 132,82 108,22" fill={DIAGRAM_COLORS.a} fillOpacity={0.16} stroke={DIAGRAM_COLORS.a} strokeWidth={2} />
      <path d="M42 82 A18 18 0 0 0 36 68" fill="none" stroke={DIAGRAM_COLORS.c} strokeWidth={1.5} />
      <path d="M108 22 A20 20 0 0 1 118 40" fill="none" stroke={DIAGRAM_COLORS.c} strokeWidth={1.5} />
      <circle cx={24} cy={82} r={3.5} fill={DIAGRAM_COLORS.c} />
      <circle cx={132} cy={82} r={3.5} fill={DIAGRAM_COLORS.c} />
      <circle cx={108} cy={22} r={3.5} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  "trig-identities": (
    <g>
      <Grid />
      <line x1={8} y1={50} x2={152} y2={50} stroke={AXIS} strokeWidth={1} />
      <path d={curve((x) => 50 - 30 * Math.sin(((x - 8) / 144) * Math.PI * 2))} fill="none" stroke={DIAGRAM_COLORS.a} strokeWidth={2} />
      <path d={curve((x) => 50 - 18 * Math.sin(((x - 8) / 144) * Math.PI * 4))} fill="none" stroke={DIAGRAM_COLORS.b} strokeWidth={1.5} strokeDasharray="4 3" />
      <circle cx={116} cy={26} r={4} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  "limits-continuity": (
    <g>
      <Grid />
      <line x1={8} y1={50} x2={152} y2={50} stroke={AXIS} strokeWidth={1} />
      <line x1={80} y1={6} x2={80} y2={94} stroke={AXIS} strokeWidth={1} />
      <path d={curve((x) => 70 - 0.012 * (x - 20) ** 2, 10, 76)} fill="none" stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <path d={curve((x) => 70 - 0.012 * (x - 20) ** 2, 84, 150)} fill="none" stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <circle cx={80} cy={22} r={5} fill="#161616" stroke={DIAGRAM_COLORS.c} strokeWidth={2} />
      <line x1={64} y1={22} x2={76} y2={22} stroke={DIAGRAM_COLORS.c} strokeWidth={1.5} />
      <line x1={84} y1={22} x2={96} y2={22} stroke={DIAGRAM_COLORS.c} strokeWidth={1.5} />
    </g>
  ),
  "derivative-tangent": (
    <g>
      <Grid />
      <line x1={8} y1={58} x2={152} y2={58} stroke={AXIS} strokeWidth={1} />
      <line x1={80} y1={6} x2={80} y2={94} stroke={AXIS} strokeWidth={1} />
      <path d={curve((x) => 84 - 0.01 * (x - 46) ** 2, 12, 148)} fill="none" stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <line x1={20} y1={76} x2={140} y2={16} stroke={DIAGRAM_COLORS.b} strokeWidth={2} />
      <circle cx={92} cy={40} r={4.5} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  "mean-median-deviation": (
    <g>
      <line x1={16} y1={84} x2={148} y2={84} stroke={AXIS} strokeWidth={1} />
      <g fill={DIAGRAM_COLORS.a}>
        <rect x={24} y={56} width={14} height={28} fillOpacity={0.5} />
        <rect x={46} y={36} width={14} height={48} fillOpacity={0.7} />
        <rect x={68} y={20} width={14} height={64} />
        <rect x={90} y={30} width={14} height={54} fillOpacity={0.8} />
        <rect x={112} y={52} width={14} height={32} fillOpacity={0.55} />
      </g>
      <line x1={76} y1={12} x2={76} y2={88} stroke={DIAGRAM_COLORS.c} strokeWidth={2} strokeDasharray="4 3" />
      <circle cx={76} cy={20} r={3.5} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  "definite-integral": (
    <g>
      <Grid />
      <line x1={8} y1={74} x2={152} y2={74} stroke={AXIS} strokeWidth={1} />
      <path d={curve((x) => 74 - 0.005 * (x - 80) ** 2 + 6, 22, 138)} fill="none" stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <path d="M36 74 L36 71 L48 63 L60 56 L72 51 L84 48 L96 48 L108 51 L120 57 L132 65 L132 74 Z" fill={DIAGRAM_COLORS.a} fillOpacity={0.25} stroke="none" />
      {Array.from({ length: 9 }, (_, index) => (
        <line key={index} x1={36 + index * 12} y1={74} x2={36 + index * 12} y2={74 - (48 + 26 * Math.sin((index / 8) * Math.PI)) + 26} stroke={DIAGRAM_COLORS.c} strokeWidth={0.8} strokeOpacity={0.6} />
      ))}
    </g>
  ),
  "vectors-2d-3d": (
    <g>
      <Grid />
      <line x1={8} y1={72} x2={152} y2={72} stroke={AXIS} strokeWidth={1} />
      <line x1={40} y1={8} x2={40} y2={94} stroke={AXIS} strokeWidth={1} />
      <line x1={40} y1={72} x2={108} y2={30} stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <polygon points="108,30 96,31 103,42" fill={DIAGRAM_COLORS.a} />
      <line x1={40} y1={72} x2={84} y2={82} stroke={DIAGRAM_COLORS.b} strokeWidth={2.5} />
      <polygon points="84,82 74,80 77,72" fill={DIAGRAM_COLORS.b} />
      <circle cx={40} cy={72} r={3.5} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  "dot-cross-product": (
    <g>
      <Grid />
      <line x1={30} y1={74} x2={30} y2={14} stroke={AXIS} strokeWidth={1} />
      <line x1={20} y1={74} x2={140} y2={74} stroke={AXIS} strokeWidth={1} />
      <line x1={30} y1={74} x2={108} y2={74} stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <line x1={30} y1={74} x2={88} y2={26} stroke={DIAGRAM_COLORS.b} strokeWidth={2.5} />
      <path d="M58 74 A28 28 0 0 0 52 55" fill="none" stroke={DIAGRAM_COLORS.c} strokeWidth={1.5} />
      <circle cx={30} cy={74} r={3.5} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  "normal-distribution": (
    <g>
      <Grid />
      <line x1={8} y1={82} x2={152} y2={82} stroke={AXIS} strokeWidth={1} />
      <path d="M20 82 C46 82 50 22 80 22 C110 22 114 82 140 82 Z" fill={DIAGRAM_COLORS.a} fillOpacity={0.18} stroke={DIAGRAM_COLORS.a} strokeWidth={2} />
      <path d="M92 82 C104 82 106 34 116 31 L116 82 Z" fill={DIAGRAM_COLORS.c} fillOpacity={0.3} stroke="none" />
      <line x1={80} y1={20} x2={80} y2={84} stroke={DIAGRAM_COLORS.b} strokeWidth={1.5} strokeDasharray="4 3" />
      <circle cx={116} cy={31} r={3.5} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  "matrix-transformations": (
    <g>
      <Grid />
      <line x1={8} y1={58} x2={152} y2={58} stroke={AXIS} strokeWidth={1} />
      <line x1={54} y1={6} x2={54} y2={94} stroke={AXIS} strokeWidth={1} />
      <polygon points="54,58 54,30 82,30 82,58" fill={DIAGRAM_COLORS.b} fillOpacity={0.18} stroke={DIAGRAM_COLORS.b} strokeWidth={1.5} strokeDasharray="4 3" />
      <polygon points="54,58 86,44 122,58 90,72" fill={DIAGRAM_COLORS.a} fillOpacity={0.22} stroke={DIAGRAM_COLORS.a} strokeWidth={2} />
      <circle cx={54} cy={58} r={3.5} fill={DIAGRAM_COLORS.c} />
      <circle cx={122} cy={58} r={3.5} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
};

const axes = (
  <>
    <line x1={8} y1={60} x2={152} y2={60} stroke={AXIS} strokeWidth={1} />
    <line x1={72} y1={6} x2={72} y2={94} stroke={AXIS} strokeWidth={1} />
  </>
);

const bars = (
  <g fill={DIAGRAM_COLORS.a}>
    <rect x={30} y={58} width={16} height={30} fillOpacity={0.45} />
    <rect x={54} y={38} width={16} height={50} fillOpacity={0.75} />
    <rect x={78} y={22} width={16} height={66} />
    <rect x={102} y={40} width={16} height={48} fillOpacity={0.7} />
    <rect x={126} y={56} width={16} height={32} fillOpacity={0.4} />
  </g>
);

const strandFallbacks: Record<Strand, ReactNode> = {
  algebra: (
    <g>
      <Grid />
      {axes}
      <line x1={14} y1={82} x2={146} y2={24} stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <circle cx={72} cy={64} r={4} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  functions: (
    <g>
      <Grid />
      {axes}
      <path d={curve((x) => 76 - 0.014 * (x - 80) ** 2)} fill="none" stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <circle cx={80} cy={76} r={4} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  trigonometry: (
    <g>
      <Grid />
      <line x1={8} y1={50} x2={152} y2={50} stroke={AXIS} strokeWidth={1} />
      <path d={curve((x) => 50 - 32 * Math.sin(((x - 8) / 144) * Math.PI * 2))} fill="none" stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <circle cx={44} cy={18} r={4} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  geometry: (
    <g>
      <polygon points="26,82 132,82 100,22" fill={DIAGRAM_COLORS.a} fillOpacity={0.18} stroke={DIAGRAM_COLORS.a} strokeWidth={2} />
      <circle cx={100} cy={22} r={4} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  calculus: (
    <g>
      <Grid />
      {axes}
      <path d={curve((x) => 78 - 0.012 * (x - 60) ** 2, 16, 148)} fill="none" stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <line x1={26} y1={74} x2={132} y2={26} stroke={DIAGRAM_COLORS.b} strokeWidth={2} />
      <circle cx={88} cy={44} r={4} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  statistics: (
    <g>
      <line x1={16} y1={90} x2={150} y2={90} stroke={AXIS} strokeWidth={1} />
      {bars}
      <line x1={80} y1={14} x2={80} y2={92} stroke={DIAGRAM_COLORS.c} strokeWidth={2} strokeDasharray="4 3" />
    </g>
  ),
  matrices: (
    <g>
      <Grid />
      <line x1={30} y1={76} x2={30} y2={14} stroke={AXIS} strokeWidth={1} />
      <line x1={20} y1={76} x2={142} y2={76} stroke={AXIS} strokeWidth={1} />
      <line x1={30} y1={76} x2={106} y2={28} stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <line x1={30} y1={76} x2={96} y2={76} stroke={DIAGRAM_COLORS.b} strokeWidth={2.5} />
      <circle cx={106} cy={28} r={4} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  sequences: (
    <g>
      <line x1={12} y1={84} x2={150} y2={84} stroke={AXIS} strokeWidth={1} />
      {Array.from({ length: 7 }, (_, index) => {
        const x = 22 + index * 19;
        const y = 72 - index * 9;
        return (
          <g key={index}>
            <line x1={x} y1={84} x2={x} y2={y} stroke={DIAGRAM_COLORS.b} strokeWidth={1.5} />
            <circle cx={x} cy={y} r={3.5} fill={DIAGRAM_COLORS.a} />
          </g>
        );
      })}
    </g>
  ),
  complex: (
    <g>
      <Grid />
      <line x1={10} y1={56} x2={150} y2={56} stroke={AXIS} strokeWidth={1} />
      <line x1={80} y1={6} x2={80} y2={94} stroke={AXIS} strokeWidth={1} />
      <circle cx={80} cy={56} r={34} fill="none" stroke={DIAGRAM_COLORS.b} strokeWidth={1.5} />
      <line x1={80} y1={56} x2={108} y2={28} stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <circle cx={108} cy={28} r={4} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  logarithms: (
    <g>
      <Grid />
      {axes}
      <path d={curve((x) => 82 - 0.0025 * (x - 20) ** 2, 14, 148)} fill="none" stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <circle cx={120} cy={18} r={4} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  "differential-equations": (
    <g>
      <Grid />
      {axes}
      <path d={curve((x) => 74 - 0.006 * (x - 70) ** 2, 16, 146)} fill="none" stroke={DIAGRAM_COLORS.a} strokeWidth={2.5} />
      <path d={curve((x) => 60 - 0.006 * (x - 60) ** 2, 16, 140)} fill="none" stroke={DIAGRAM_COLORS.b} strokeWidth={1.5} strokeDasharray="5 3" />
      <circle cx={110} cy={38} r={4} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  multivariable: (
    <g>
      <Grid />
      <ellipse cx={80} cy={50} rx={54} ry={22} fill="none" stroke={DIAGRAM_COLORS.a} strokeWidth={1.5} />
      <ellipse cx={80} cy={50} rx={36} ry={14} fill="none" stroke={DIAGRAM_COLORS.b} strokeWidth={1.5} />
      <ellipse cx={80} cy={50} rx={18} ry={7} fill="none" stroke={DIAGRAM_COLORS.c} strokeWidth={1.5} />
      <line x1={80} y1={50} x2={112} y2={30} stroke={DIAGRAM_COLORS.c} strokeWidth={2.5} />
      <circle cx={112} cy={30} r={3.5} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  "linear-algebra": (
    <g>
      <Grid />
      <line x1={8} y1={58} x2={152} y2={58} stroke={AXIS} strokeWidth={1} />
      <line x1={64} y1={6} x2={64} y2={94} stroke={AXIS} strokeWidth={1} />
      <polygon points="64,58 64,30 92,30 92,58" fill={DIAGRAM_COLORS.b} fillOpacity={0.16} stroke={DIAGRAM_COLORS.b} strokeWidth={1.5} strokeDasharray="4 3" />
      <polygon points="64,58 100,42 128,58 92,74" fill={DIAGRAM_COLORS.a} fillOpacity={0.22} stroke={DIAGRAM_COLORS.a} strokeWidth={2} />
      <circle cx={128} cy={58} r={4} fill={DIAGRAM_COLORS.c} />
    </g>
  ),
  discrete: (
    <g>
      <g stroke={DIAGRAM_COLORS.b} strokeWidth={1.5}>
        <line x1={30} y1={30} x2={80} y2={24} />
        <line x1={80} y1={24} x2={126} y2={40} />
        <line x1={30} y1={30} x2={54} y2={76} />
        <line x1={54} y1={76} x2={126} y2={40} />
        <line x1={80} y1={24} x2={54} y2={76} />
      </g>
      {[
        [30, 30],
        [80, 24],
        [126, 40],
        [54, 76],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={5} fill={DIAGRAM_COLORS.a} />
      ))}
    </g>
  ),
};

export const LessonPreview = ({
  id,
  strand,
}: {
  id: string;
  strand?: Strand;
}) => (
  <svg
    viewBox="0 0 160 100"
    className="h-full w-full"
    role="img"
    aria-label={`${id} preview`}
    preserveAspectRatio="xMidYMid meet"
  >
    <rect width={160} height={100} fill="transparent" />
    {previews[id] ??
      (strand ? strandFallbacks[strand] : undefined) ?? (
        <g>
          <Grid />
          <path d={curve((x) => 70 - 0.008 * (x - 80) ** 2)} fill="none" stroke={DIAGRAM_COLORS.a} strokeWidth={2} />
        </g>
      )}
  </svg>
);
