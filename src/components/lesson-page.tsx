import type { ReactNode } from "react";

import { Card } from "./card.tsx";
import { Tag } from "./tag.tsx";
import { levelLabel, strandLabel, type Level, type Strand } from "../lib/curriculum.ts";

type Props = {
  title: string;
  intro: string;
  level: Level;
  strand: Strand;
  plot: ReactNode;
  working: ReactNode;
  controls: ReactNode;
  explanation: ReactNode;
};

export const LessonPage = ({
  title,
  intro,
  level,
  strand,
  plot,
  working,
  controls,
  explanation,
}: Props) => (
  <div className="flex flex-col gap-8">
    <div className="flex max-w-2xl flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        <Tag>{levelLabel(level)}</Tag>
        <Tag>{strandLabel(strand)}</Tag>
      </div>
      <h1>{title}</h1>
      <p className="text-base leading-6 text-muted-foreground">{intro}</p>
    </div>

    <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_380px]">
      {plot}

      <div className="flex flex-col gap-4">
        <Card className="flex flex-col gap-4">
          <h2 className="text-xl">Working</h2>
          {working}
        </Card>

        <Card className="flex flex-col gap-4">
          <h2 className="text-xl">Controls</h2>
          {controls}
        </Card>
      </div>
    </div>

    <Card className="flex flex-col gap-4">
      <h2>Explanation</h2>
      {explanation}
    </Card>
  </div>
);
