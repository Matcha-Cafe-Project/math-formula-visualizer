import { useState } from "react";

import { Card } from "../components/card.tsx";
import { TrigVisualizer } from "../components/trig-visualizer.tsx";
import { ValueControl } from "../components/value-control.tsx";
import { formatNumber } from "../lib/geometry.ts";

export const Trig = () => {
  const [amplitude, setAmplitude] = useState(1);
  const [frequency, setFrequency] = useState(1);
  const [phase, setPhase] = useState(0);

  const radians = (phase * Math.PI) / 180;
  const sinValue = amplitude * Math.sin(radians);
  const cosValue = amplitude * Math.cos(radians);
  const period = 360 / frequency;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex max-w-2xl flex-col gap-3">
        <h1>Sine and cosine</h1>
        <p className="text-base leading-6 text-muted-foreground">
          Change amplitude, frequency and phase. The curves show both waves,
          and the unit circle shows the phase angle.
        </p>
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
        <TrigVisualizer
          amplitude={amplitude}
          frequency={frequency}
          phase={phase}
        />

        <div className="flex flex-col gap-4">
          <Card className="flex flex-col gap-4">
            <h3>Working</h3>
            <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
              <dt className="text-muted-foreground">Amplitude A</dt>
              <dd className="text-right tabular-nums">
                {formatNumber(amplitude, 1)}
              </dd>
              <dt className="text-muted-foreground">Frequency f</dt>
              <dd className="text-right tabular-nums">
                {formatNumber(frequency, 1)}
              </dd>
              <dt className="text-muted-foreground">Phase</dt>
              <dd className="text-right tabular-nums">
                {formatNumber(phase, 0)} degrees
              </dd>
              <dt className="text-muted-foreground">Period 360 / f</dt>
              <dd className="text-right tabular-nums">
                {formatNumber(period, 2)} degrees
              </dd>
              <dt className="text-muted-foreground">Sine at phase</dt>
              <dd className="text-right tabular-nums">
                {formatNumber(sinValue, 2)}
              </dd>
              <dt className="text-muted-foreground">Cosine at phase</dt>
              <dd className="text-right tabular-nums">
                {formatNumber(cosValue, 2)}
              </dd>
            </dl>
            <div className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs">
              <p className="break-words">
                y = {formatNumber(amplitude, 1)} sin(
                {formatNumber(frequency, 1)} θ + {formatNumber(phase, 0)}°)
              </p>
              <p className="break-words">
                y = {formatNumber(amplitude, 1)} cos(
                {formatNumber(frequency, 1)} θ + {formatNumber(phase, 0)}°)
              </p>
              <p className="break-words">
                sin({formatNumber(phase, 0)}°) ={" "}
                {formatNumber(Math.sin(radians), 2)}, cos(
                {formatNumber(phase, 0)}°) ={" "}
                {formatNumber(Math.cos(radians), 2)}
              </p>
            </div>
          </Card>

          <Card className="flex flex-col gap-4">
            <h3>Wave controls</h3>
            <ValueControl
              label="Amplitude A"
              value={amplitude}
              min={0.1}
              max={5}
              step={0.1}
              onChange={setAmplitude}
            />
            <ValueControl
              label="Frequency f"
              value={frequency}
              min={0.1}
              max={5}
              step={0.1}
              onChange={setFrequency}
            />
            <ValueControl
              label="Phase (degrees)"
              value={phase}
              min={-180}
              max={180}
              step={1}
              decimals={0}
              onChange={setPhase}
            />
          </Card>
        </div>
      </div>
    </div>
  );
};
