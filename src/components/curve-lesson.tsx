import { useMemo, useState, type ReactNode } from "react";

import { LessonPage } from "./lesson-page.tsx";
import { PlotCard, type PlotScale } from "./plot.tsx";
import { ResetButton } from "./reset-button.tsx";
import { ValueControl } from "./value-control.tsx";
import { DIAGRAM_COLORS } from "../lib/colors.ts";
import type { Level, Strand } from "../lib/curriculum.ts";

export type CurveParam = {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  initial: number;
  decimals?: number;
  unit?: string;
};

export type CurveSpec = {
  fn: (x: number) => number;
  color?: string;
  dashed?: boolean;
  width?: number;
  from?: number;
  to?: number;
};

export type ShadeSpec = {
  fn: (x: number) => number;
  from: number;
  to: number;
  baseline?: number;
  color?: string;
  opacity?: number;
};

export type MarkerSpec = {
  x: number;
  y: number;
  color?: string;
  radius?: number;
};

export type SegmentSpec = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  dashed?: boolean;
  width?: number;
  opacity?: number;
};

export type CurveScene = {
  xMin: number;
  xMax: number;
  yMin?: number;
  yMax?: number;
  xStep?: number;
  yStep?: number;
  xLabel?: string;
  yLabel?: string;
  curves?: CurveSpec[];
  shades?: ShadeSpec[];
  markers?: MarkerSpec[];
  segments?: SegmentSpec[];
  extra?: (scale: PlotScale) => ReactNode;
  plotTitle: string;
  caption: string;
  plotLabel: string;
  rows: { label: string; value: string }[];
  steps?: ReactNode;
  warning?: string | null;
};

type Props = {
  title: string;
  intro: string;
  level: Level;
  strand: Strand;
  params: CurveParam[];
  build: (values: Record<string, number>) => CurveScene;
  explanation: ReactNode;
};

const sampleRange = (
  fn: (x: number) => number,
  from: number,
  to: number,
  count = 120,
) => {
  const values: number[] = [];
  for (let index = 0; index <= count; index += 1) {
    const x = from + ((to - from) * index) / count;
    const y = fn(x);
    if (Number.isFinite(y)) values.push(y);
  }
  return values;
};

export const CurveLesson = ({
  title,
  intro,
  level,
  strand,
  params,
  build,
  explanation,
}: Props) => {
  const [values, setValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(params.map((param) => [param.key, param.initial])),
  );

  const scene = useMemo(() => build(values), [build, values]);

  const range = useMemo(() => {
    let { yMin, yMax } = scene;
    if (yMin === undefined || yMax === undefined) {
      const ys: number[] = [];
      const add = (fn: (x: number) => number, from: number, to: number) => {
        const start = Math.max(from, scene.xMin);
        const end = Math.min(to, scene.xMax);
        if (end <= start) return;
        ys.push(...sampleRange(fn, start, end));
      };

      for (const curve of scene.curves ?? []) {
        add(curve.fn, curve.from ?? scene.xMin, curve.to ?? scene.xMax);
      }
      for (const shade of scene.shades ?? []) {
        add(shade.fn, shade.from, shade.to);
        ys.push(shade.baseline ?? 0);
      }
      for (const marker of scene.markers ?? []) ys.push(marker.y);
      for (const segment of scene.segments ?? []) {
        ys.push(segment.y1, segment.y2);
      }

      const lo = ys.length > 0 ? Math.min(...ys) : -1;
      const hi = ys.length > 0 ? Math.max(...ys) : 1;
      const span = hi - lo;
      const padding = span > 1e-6 ? span * 0.08 : 1;
      yMin ??= lo - padding;
      yMax ??= hi + padding;
    }

    if (!Number.isFinite(yMin) || !Number.isFinite(yMax) || yMax - yMin < 1e-6) {
      return { yMin: -1, yMax: 1 };
    }
    return { yMin, yMax };
  }, [scene]);

  const setValue = (key: string, next: number) => {
    const param = params.find((entry) => entry.key === key);
    const bounded = param
      ? Math.min(param.max, Math.max(param.min, next))
      : next;
    setValues((current) => ({ ...current, [key]: bounded }));
  };

  const reset = () =>
    setValues(Object.fromEntries(params.map((param) => [param.key, param.initial])));

  return (
    <LessonPage
      title={title}
      intro={intro}
      level={level}
      strand={strand}
      plot={
        <PlotCard
          title={scene.plotTitle}
          caption={scene.caption}
          xMin={scene.xMin}
          xMax={scene.xMax}
          yMin={scene.yMin ?? range.yMin}
          yMax={scene.yMax ?? range.yMax}
          xStep={scene.xStep}
          yStep={scene.yStep}
          xLabel={scene.xLabel}
          yLabel={scene.yLabel}
          label={scene.plotLabel}
        >
          {(scale) => {
            const { toX, toY } = scale;
            const curvePath = (spec: CurveSpec) => {
              const from = Math.max(spec.from ?? scene.xMin, scene.xMin);
              const to = Math.min(spec.to ?? scene.xMax, scene.xMax);
              if (to <= from) return "";
              const steps = 240;
              let path = "";
              let penDown = false;
              for (let index = 0; index <= steps; index += 1) {
                const x = from + ((to - from) * index) / steps;
                const y = spec.fn(x);
                if (!Number.isFinite(y)) {
                  penDown = false;
                  continue;
                }
                path += `${penDown ? "L" : "M"}${toX(x).toFixed(2)} ${toY(y).toFixed(2)}`;
                penDown = true;
              }
              return path;
            };

            return (
              <>
                {scene.shades?.map((shade, index) => {
                  const from = Math.max(shade.from, scene.xMin);
                  const to = Math.min(shade.to, scene.xMax);
                  if (to <= from) return null;
                  const baseline = shade.baseline ?? 0;
                  const steps = 140;
                  let path = `M${toX(from)} ${toY(baseline)}`;
                  for (let step = 0; step <= steps; step += 1) {
                    const x = from + ((to - from) * step) / steps;
                    path += `L${toX(x).toFixed(2)} ${toY(shade.fn(x)).toFixed(2)}`;
                  }
                  path += `L${toX(to)} ${toY(baseline)} Z`;
                  return (
                    <path
                      key={`shade-${index}`}
                      d={path}
                      fill={shade.color ?? DIAGRAM_COLORS.a}
                      fillOpacity={shade.opacity ?? 0.24}
                      stroke="none"
                    />
                  );
                })}
                {scene.segments?.map((segment, index) => (
                  <line
                    key={`segment-${index}`}
                    x1={toX(segment.x1)}
                    y1={toY(segment.y1)}
                    x2={toX(segment.x2)}
                    y2={toY(segment.y2)}
                    stroke={segment.color ?? DIAGRAM_COLORS.b}
                    strokeWidth={segment.width ?? 2}
                    strokeOpacity={segment.opacity}
                    strokeDasharray={segment.dashed ? "6 4" : undefined}
                  />
                ))}
                {scene.curves?.map((curve, index) => {
                  const d = curvePath(curve);
                  if (!d) return null;
                  return (
                    <path
                      key={`curve-${index}`}
                      d={d}
                      fill="none"
                      stroke={curve.color ?? DIAGRAM_COLORS.a}
                      strokeWidth={curve.width ?? 2.5}
                      strokeDasharray={curve.dashed ? "6 4" : undefined}
                      strokeLinecap="round"
                    />
                  );
                })}
                {scene.markers?.map((marker, index) => (
                  <circle
                    key={`marker-${index}`}
                    cx={toX(marker.x)}
                    cy={toY(marker.y)}
                    r={marker.radius ?? 5}
                    fill={marker.color ?? DIAGRAM_COLORS.c}
                  />
                ))}
                {scene.extra?.(scale)}
              </>
            );
          }}
        </PlotCard>
      }
      working={
        <>
          <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
            {scene.rows.map((row) => (
              <div key={row.label} className="contents">
                <dt className="text-muted-foreground">{row.label}</dt>
                <dd className="text-right tabular-nums">{row.value}</dd>
              </div>
            ))}
          </dl>
          {scene.steps && (
            <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
              {scene.steps}
            </div>
          )}
          {scene.warning && (
            <p className="text-xs leading-5 text-destructive">{scene.warning}</p>
          )}
        </>
      }
      controls={
        <>
          {params.map((param) => (
            <ValueControl
              key={param.key}
              label={param.label}
              value={values[param.key]}
              min={param.min}
              max={param.max}
              step={param.step}
              decimals={param.decimals}
              unit={param.unit}
              onChange={(next) => setValue(param.key, next)}
            />
          ))}
          <ResetButton onClick={reset} />
        </>
      }
      explanation={explanation}
    />
  );
};
