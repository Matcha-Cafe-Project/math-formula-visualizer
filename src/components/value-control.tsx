import { Field, FieldLabel } from "@ui-sdk/react/field";
import { useId } from "react";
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

import { formatNumber } from "../lib/geometry.ts";

type Props = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  decimals?: number;
  unit?: string;
};

export const ValueControl = ({
  label,
  value,
  min,
  max,
  step,
  onChange,
  decimals,
  unit,
}: Props) => {
  const controlId = useId();
  const shownDecimals =
    decimals ?? (step >= 1 ? 0 : step >= 0.1 ? 1 : step >= 0.01 ? 2 : 3);
  const format = (next: number) => formatNumber(next, shownDecimals);
  const unitLabel = unit ? ` (${unit})` : "";

  const commit = (next: number) => {
    const clamped = Math.min(max, Math.max(min, next));
    const snapped =
      step > 0 ? Math.round((clamped - min) / step) * step + min : clamped;
    onChange(Number(snapped.toFixed(6)));
  };

  return (
    <Field>
      <Slider
        value={value}
        min={min}
        max={max}
        step={step}
        format={format}
        onValueChange={(next) => {
          if (typeof next === "number") commit(next);
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <FieldLabel>{label}</FieldLabel>
          <div className="flex items-center gap-2">
            <SliderValue className="font-mono tabular-nums" />
            {unit && (
              <span className="text-xs text-muted-foreground">{unit}</span>
            )}
            <NumberInput
              value={value}
              min={min}
              max={max}
              step={step}
              format={{
                minimumFractionDigits: shownDecimals,
                maximumFractionDigits: shownDecimals,
              }}
              onValueChange={(next) => {
                if (next !== null) commit(next);
              }}
            >
              <NumberInputGroup>
                <NumberInputControl
                  id={`${controlId}-number`}
                  aria-label={`${label}${unitLabel} value`}
                  className="w-24 text-right font-mono tabular-nums"
                />
              </NumberInputGroup>
            </NumberInput>
          </div>
        </div>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb aria-label={`${label}${unitLabel} slider`} />
          </SliderTrack>
        </SliderControl>
      </Slider>
    </Field>
  );
};
