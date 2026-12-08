import { GalleryCard } from "../components/gallery-card.tsx";
import { FORMULAS } from "../lib/formulas.ts";

export const Gallery = () => (
  <div className="flex flex-col gap-8">
    <div className="flex max-w-2xl flex-col gap-3">
      <h1>Formula gallery</h1>
      <p className="text-base leading-6 text-muted-foreground">
        Six interactive math formulas. Open a card to change its values and
        watch the drawing and the working update together.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {FORMULAS.map((formula) => (
        <GalleryCard key={formula.id} id={formula.id} />
      ))}
    </div>
  </div>
);
