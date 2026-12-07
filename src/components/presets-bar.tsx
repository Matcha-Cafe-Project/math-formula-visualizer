import { Button } from "@ui-sdk/react/button";

import { Card } from "./card.tsx";
import { PRESETS, type Preset } from "../lib/presets.ts";

type Props = {
  a: number;
  b: number;
  onSelect: (preset: Preset) => void;
};

const isActive = (a: number, b: number, preset: Preset) =>
  Math.abs(a - preset.a) < 0.05 && Math.abs(b - preset.b) < 0.05;

export const PresetsBar = ({ a, b, onSelect }: Props) => (
  <Card className="flex flex-col gap-3">
    <h4>Presets</h4>
    <div className="grid grid-cols-2 gap-2">
      {PRESETS.map((preset) => {
        const active = isActive(a, b, preset);
        return (
          <Button
            key={preset.label}
            data-variant={active ? "solid" : "outline"}
            aria-pressed={active}
            onClick={() => onSelect(preset)}
          >
            {preset.label}
          </Button>
        );
      })}
    </div>
    <p className="text-xs leading-5 text-muted-foreground">
      Each triple gives a whole number for c. The sliders and points accept any
      value from 0.1 to 100 in steps of 0.1.
    </p>
  </Card>
);
