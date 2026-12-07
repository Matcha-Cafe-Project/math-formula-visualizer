import { Field, FieldLabel } from "@ui-sdk/react/field";
import {
  NumberInput,
  NumberInputControl,
  NumberInputGroup,
} from "@ui-sdk/react/number-input";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@ui-sdk/react/slider";

import { formatLength } from "../lib/geometry.ts";

type Props = {
  leg: "a" | "b";
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
};

export const LegControl = ({
  leg,
  value,
  min,
  max,
  step,
  onChange,
}: Props) => {
  const label = `Leg ${leg}`;

  return (
    <Field>
      <Slider
        value={value}
        min={min}
        max={max}
        step={step}
        format={(next: number) => formatLength(next)}
        onValueChange={(next) => {
          if (typeof next === "number") onChange(next);
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <FieldLabel>{label}</FieldLabel>
          <div className="flex items-center gap-2">
            <SliderValue className="font-mono tabular-nums" />
            <NumberInput
              value={value}
              min={min}
              max={max}
              step={step}
              format={{
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              }}
              onValueChange={(next) => {
                if (next !== null) onChange(next);
              }}
            >
              <NumberInputGroup>
                <NumberInputControl
                  aria-label={`${label} value`}
                  className="w-24 text-right font-mono tabular-nums"
                />
              </NumberInputGroup>
            </NumberInput>
          </div>
        </div>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb aria-label={`${label} slider`} />
          </SliderTrack>
        </SliderControl>
      </Slider>
    </Field>
  );
};
