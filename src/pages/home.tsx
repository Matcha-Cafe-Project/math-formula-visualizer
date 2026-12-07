import { Button } from "@ui-sdk/react/button";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@ui-sdk/react/slider";
import { useEffect, useRef, useState } from "react";

import { Card } from "../components/card.tsx";
import { TriangleDiagram } from "../components/triangle-diagram.tsx";
import { formatLength, formatNumber } from "../lib/geometry.ts";

const MIN = 1;
const MAX_A = 12;
const MAX_B = 15;

const COLORS = {
  a: "#4589ff",
  b: "#42be65",
  c: "#a56eff",
};

const presets = [
  { a: 3, b: 4, label: "3-4-5" },
  { a: 5, b: 12, label: "5-12-13" },
  { a: 6, b: 8, label: "6-8-10" },
  { a: 8, b: 15, label: "8-15-17" },
];

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const Home = () => {
  const [legs, setLegs] = useState({ a: 3, b: 4 });
  const frame = useRef<number | null>(null);

  const cancelAnimation = () => {
    if (frame.current !== null) {
      cancelAnimationFrame(frame.current);
      frame.current = null;
    }
  };

  useEffect(() => cancelAnimation, []);

  const setLeg = (key: "a" | "b", value: number) => {
    cancelAnimation();
    const max = key === "a" ? MAX_A : MAX_B;
    const next = clamp(Math.round(value), MIN, max);
    setLegs((current) => ({ ...current, [key]: next }));
  };

  const animateTo = (targetA: number, targetB: number) => {
    cancelAnimation();
    const from = legs;
    const start = performance.now();
    const duration = 560;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setLegs({
        a: from.a + (targetA - from.a) * eased,
        b: from.b + (targetB - from.b) * eased,
      });
      if (progress < 1) {
        frame.current = requestAnimationFrame(tick);
      } else {
        frame.current = null;
        setLegs({ a: targetA, b: targetB });
      }
    };

    frame.current = requestAnimationFrame(tick);
  };

  const { a, b } = legs;
  const c = Math.sqrt(a * a + b * b);
  const squareA = a * a;
  const squareB = b * b;
  const squareC = squareA + squareB;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex max-w-2xl flex-col gap-3">
        <h1>Pythagorean theorem visualizer</h1>
        <p className="text-base leading-6 text-muted-foreground">
          Move the legs of the right triangle and watch the areas of the three
          squares add up.
        </p>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        <Card className="flex flex-col gap-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3>Triangle</h3>
            <p className="text-xs text-muted-foreground">
              Drag the corner points, or use the sliders.
            </p>
          </div>
          <div className="aspect-square w-full">
            <TriangleDiagram
              a={a}
              b={b}
              min={MIN}
              maxA={MAX_A}
              maxB={MAX_B}
              onChangeA={(value) => setLeg("a", value)}
              onChangeB={(value) => setLeg("b", value)}
            />
          </div>
        </Card>

        <div className="flex flex-col gap-4">
          <Card className="flex flex-col gap-5">
            <h3>Working</h3>

            <div className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
              <span className="text-muted-foreground">a</span>
              <span className="text-right">{formatLength(a)}</span>
              <span className="text-muted-foreground">b</span>
              <span className="text-right">{formatLength(b)}</span>
              <span className="text-muted-foreground">c = sqrt(a² + b²)</span>
              <span className="text-right">{formatNumber(c, 2)}</span>
            </div>

            <p className="font-mono text-xs text-muted-foreground">
              c = sqrt({formatNumber(squareA, 1)} +{" "}
              {formatNumber(squareB, 1)}) = {formatNumber(c, 2)}
            </p>

            <div className="grid grid-cols-3 gap-2">
              <div className="border-t-2 border-[#4589ff] bg-[#161616] p-2">
                <p className="font-mono text-xs text-muted-foreground">a²</p>
                <p className="font-mono text-lg text-[#4589ff]">
                  {formatNumber(squareA, 1)}
                </p>
              </div>
              <div className="border-t-2 border-[#42be65] bg-[#161616] p-2">
                <p className="font-mono text-xs text-muted-foreground">b²</p>
                <p className="font-mono text-lg text-[#42be65]">
                  {formatNumber(squareB, 1)}
                </p>
              </div>
              <div className="border-t-2 border-[#a56eff] bg-[#161616] p-2">
                <p className="font-mono text-xs text-muted-foreground">c²</p>
                <p className="font-mono text-lg text-[#a56eff]">
                  {formatNumber(squareC, 1)}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-1 border-t border-border pt-4">
              <p className="text-xs text-muted-foreground">a² + b² = c²</p>
              <p className="font-mono text-xl">
                <span style={{ color: COLORS.a }}>
                  {formatNumber(squareA, 1)}
                </span>
                <span className="text-muted-foreground"> + </span>
                <span style={{ color: COLORS.b }}>
                  {formatNumber(squareB, 1)}
                </span>
                <span className="text-muted-foreground"> = </span>
                <span style={{ color: COLORS.c }}>
                  {formatNumber(squareC, 1)}
                </span>
              </p>
            </div>

            <Field>
              <Slider
                value={a}
                min={MIN}
                max={MAX_A}
                step={1}
                format={(value: number) => formatLength(value)}
                onValueChange={(value) => setLeg("a", value as number)}
              >
                <div className="flex items-center justify-between gap-2">
                  <FieldLabel>Leg a</FieldLabel>
                  <SliderValue />
                </div>
                <SliderControl>
                  <SliderTrack>
                    <SliderIndicator />
                    <SliderThumb aria-label="Leg a" />
                  </SliderTrack>
                </SliderControl>
              </Slider>
            </Field>

            <Field>
              <Slider
                value={b}
                min={MIN}
                max={MAX_B}
                step={1}
                format={(value: number) => formatLength(value)}
                onValueChange={(value) => setLeg("b", value as number)}
              >
                <div className="flex items-center justify-between gap-2">
                  <FieldLabel>Leg b</FieldLabel>
                  <SliderValue />
                </div>
                <SliderControl>
                  <SliderTrack>
                    <SliderIndicator />
                    <SliderThumb aria-label="Leg b" />
                  </SliderTrack>
                </SliderControl>
              </Slider>
            </Field>
          </Card>

          <Card className="flex flex-col gap-3">
            <h4>Presets</h4>
            <div className="grid grid-cols-2 gap-2">
              {presets.map((preset) => {
                const active =
                  Math.round(a) === preset.a && Math.round(b) === preset.b;
                return (
                  <Button
                    key={preset.label}
                    data-variant={active ? "solid" : "outline"}
                    onClick={() => animateTo(preset.a, preset.b)}
                  >
                    {preset.label}
                  </Button>
                );
              })}
            </div>
            <p className="text-xs leading-5 text-muted-foreground">
              Each triple gives a whole number for c. The sliders and points
              accept any whole number in range.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};
