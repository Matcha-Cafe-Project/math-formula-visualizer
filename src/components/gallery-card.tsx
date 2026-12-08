import { ArrowRightIcon } from "lucide-react";
import { Link } from "react-router";

import { Card } from "./card.tsx";
import { FormulaPreview } from "./formula-preview.tsx";
import { formulaById, formulaHref, type FormulaId } from "../lib/formulas.ts";

export const GalleryCard = ({ id }: { id: FormulaId }) => {
  const formula = formulaById(id);

  return (
    <Link
      to={formulaHref(id)}
      className="group block h-full text-foreground no-underline hover:text-foreground hover:no-underline"
      aria-label={`Open ${formula.name}`}
    >
      <Card className="flex h-full flex-col gap-3 transition-colors motion-reduce:transition-none group-hover:bg-layer-hover group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-[var(--ui-ring)]">
        <div className="aspect-[16/10] w-full bg-background p-2">
          <FormulaPreview id={id} />
        </div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h3>{formula.name}</h3>
            <p className="text-xs leading-5 text-muted-foreground">
              {formula.description}
            </p>
          </div>
          <ArrowRightIcon
            aria-hidden="true"
            className="mt-1 size-5 shrink-0 text-link transition-transform motion-reduce:transform-none group-hover:translate-x-1"
          />
        </div>
      </Card>
    </Link>
  );
};
