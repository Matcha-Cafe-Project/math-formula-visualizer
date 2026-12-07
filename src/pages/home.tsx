import { useEffect, useRef, useState } from "react";

import { Card } from "../components/card.tsx";
import { LegControl } from "../components/leg-control.tsx";
import { PresetsBar } from "../components/presets-bar.tsx";
import { TriangleDiagram } from "../components/triangle-diagram.tsx";
import { WorkingPanel } from "../components/working-panel.tsx";
import {
  clampLeg,
  LEG_MAX,
  LEG_MIN,
  LEG_STEP,
} from "../lib/geometry.ts";
import type { Preset } from "../lib/presets.ts";

type Legs = { a: number; b: number };

export const Home = () => {
  const [legs, setLegs] = useState<Legs>({ a: 3, b: 4 });
  const legsRef = useRef(legs);
  const frame = useRef<number | null>(null);

  const cancelAnimation = () => {
    if (frame.current !== null) {
      cancelAnimationFrame(frame.current);
      frame.current = null;
    }
  };

  useEffect(() => cancelAnimation, []);

  const updateLegs = (next: Legs) => {
    legsRef.current = next;
    setLegs(next);
  };

  const setLeg = (key: "a" | "b", value: number) => {
    cancelAnimation();
    const next = clampLeg(value);
    const current = legsRef.current;
    if (current[key] === next) return;
    updateLegs({ ...current, [key]: next });
  };

  const animateTo = (preset: Preset) => {
    cancelAnimation();
    const from = legsRef.current;
    const targetA = clampLeg(preset.a);
    const targetB = clampLeg(preset.b);
    const start = performance.now();
    const duration = 560;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      updateLegs({
        a: clampLeg(from.a + (targetA - from.a) * eased),
        b: clampLeg(from.b + (targetB - from.b) * eased),
      });
      if (progress < 1) {
        frame.current = requestAnimationFrame(tick);
      } else {
        frame.current = null;
        updateLegs({ a: targetA, b: targetB });
      }
    };

    frame.current = requestAnimationFrame(tick);
  };

  const { a, b } = legs;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex max-w-2xl flex-col gap-3">
        <h1>Pythagorean theorem visualizer</h1>
        <p className="text-base leading-6 text-muted-foreground">
          Move the legs of the right triangle and watch the areas of the three
          squares add up. Both legs run from 0.1 to 100 in steps of 0.1.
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
          <div className="mx-auto aspect-square w-full max-w-[520px]">
            <TriangleDiagram
              a={a}
              b={b}
              onChangeA={(value) => setLeg("a", value)}
              onChangeB={(value) => setLeg("b", value)}
            />
          </div>
        </Card>

        <div className="flex flex-col gap-4">
          <WorkingPanel a={a} b={b} />

          <Card className="flex flex-col gap-4">
            <h3>Legs</h3>
            <LegControl
              leg="a"
              value={a}
              min={LEG_MIN}
              max={LEG_MAX}
              step={LEG_STEP}
              onChange={(value) => setLeg("a", value)}
            />
            <LegControl
              leg="b"
              value={b}
              min={LEG_MIN}
              max={LEG_MAX}
              step={LEG_STEP}
              onChange={(value) => setLeg("b", value)}
            />
          </Card>

          <PresetsBar a={a} b={b} onSelect={animateTo} />
        </div>
      </div>
    </div>
  );
};
