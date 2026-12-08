import { ArrowRightIcon } from "lucide-react";
import { Link } from "react-router";

import { Card } from "./card.tsx";
import { LessonPreview } from "./lesson-preview.tsx";
import { Tag } from "./tag.tsx";
import {
  lessonHref,
  levelLabel,
  strandLabel,
  type Lesson,
} from "../lib/curriculum.ts";

export const LessonCard = ({ lesson }: { lesson: Lesson }) => (
  <Link
    to={lessonHref(lesson)}
    className="group block h-full text-foreground no-underline hover:text-foreground hover:no-underline"
    aria-label={`Open ${lesson.title}`}
  >
    <Card className="flex h-full flex-col gap-3 transition-colors motion-reduce:transition-none group-hover:bg-layer-hover group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-[var(--ui-ring)]">
      <div className="aspect-[16/10] w-full bg-background p-2">
        <LessonPreview id={lesson.id} strand={lesson.strand} />
      </div>
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h3>{lesson.title}</h3>
          <p className="text-xs leading-5 text-muted-foreground">{lesson.description}</p>
        </div>
        <ArrowRightIcon
          aria-hidden="true"
          className="mt-1 size-5 shrink-0 text-link transition-transform motion-reduce:transform-none group-hover:translate-x-1"
        />
      </div>
      <div className="mt-auto flex flex-wrap gap-2">
        <Tag>{strandLabel(lesson.strand)}</Tag>
        {lesson.levels.map((level) => (
          <Tag key={level}>{levelLabel(level)}</Tag>
        ))}
      </div>
    </Card>
  </Link>
);
