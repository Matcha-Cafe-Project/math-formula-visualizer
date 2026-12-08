import { Button } from "@ui-sdk/react/button";

import { STRANDS, type Strand } from "../lib/curriculum.ts";

type Props = {
  active: Strand | null;
  onChange: (strand: Strand | null) => void;
};

export const StrandFilter = ({ active, onChange }: Props) => (
  <div className="flex flex-col gap-2">
    <p className="text-xs text-muted-foreground">Filter by topic</p>
    <div
      role="group"
      aria-label="Filter lessons by topic"
      className="flex flex-wrap gap-2"
    >
      <Button
        data-variant={active === null ? "solid" : "outline"}
        aria-pressed={active === null}
        onClick={() => onChange(null)}
      >
        Show all
      </Button>
      {STRANDS.map((strand) => {
        const selected = active === strand.id;
        return (
          <Button
            key={strand.id}
            data-variant={selected ? "solid" : "outline"}
            aria-pressed={selected}
            onClick={() => onChange(selected ? null : strand.id)}
          >
            {strand.label}
          </Button>
        );
      })}
    </div>
  </div>
);
