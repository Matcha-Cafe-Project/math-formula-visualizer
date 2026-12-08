import { useState } from "react";

import { GalleryCard } from "../components/gallery-card.tsx";
import { LessonCard } from "../components/lesson-card.tsx";
import { StrandFilter } from "../components/strand-filter.tsx";
import {
  LESSONS,
  LEVELS,
  STRANDS,
  type Strand,
} from "../lib/curriculum.ts";
import { FORMULAS } from "../lib/formulas.ts";

export const Gallery = () => {
  const [active, setActive] = useState<Strand | null>(null);

  const lessons = active
    ? LESSONS.filter((lesson) => lesson.strand === active)
    : LESSONS;
  const strandName = STRANDS.find((strand) => strand.id === active)?.label;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex max-w-2xl flex-col gap-3">
        <h1>Math formula gallery</h1>
        <p className="text-base leading-6 text-muted-foreground">
          Interactive visualisers mapped to school and university maths. Open a
          card to change its values and watch the drawing and the working update
          together.
        </p>
      </div>

      <StrandFilter active={active} onChange={setActive} />

      {active && (
        <p className="text-sm text-muted-foreground" aria-live="polite">
          Showing {lessons.length} {strandName} visualisers across every level.
        </p>
      )}

      {LEVELS.map((level) => {
        const levelLessons = lessons.filter((lesson) => lesson.level === level.id);
        if (levelLessons.length === 0) return null;
        return (
          <section key={level.id} className="flex flex-col gap-4">
            <div className="flex max-w-2xl flex-col gap-1">
              <h2>{level.label}</h2>
              <p className="text-sm leading-5 text-muted-foreground">{level.intro}</p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {levelLessons.map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} />
              ))}
            </div>
          </section>
        );
      })}

      {lessons.length === 0 && (
        <p className="text-sm text-muted-foreground">
          No visualisers match this topic yet.
        </p>
      )}

      {active === null && (
        <section className="flex flex-col gap-4 border-t border-border pt-8">
          <div className="flex max-w-2xl flex-col gap-1">
            <h2>Original formula gallery</h2>
            <p className="text-sm leading-5 text-muted-foreground">
              The six formula visualisers this site started with.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {FORMULAS.map((formula) => (
              <GalleryCard key={formula.id} id={formula.id} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
