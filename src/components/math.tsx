import katex from "katex";
import type { ReactNode } from "react";

import { cn } from "../lib/cn.ts";

type MathProps = {
  children: string;
  className?: string;
};

export const MathInline = ({ children, className }: MathProps) => (
  <span
    className={cn("inline", className)}
    dangerouslySetInnerHTML={{
      __html: katex.renderToString(children, {
        throwOnError: false,
        displayMode: false,
        strict: false,
      }),
    }}
  />
);

export const MathBlock = ({ children, className }: MathProps) => (
  <div
    role="region"
    aria-label="Formula"
    className={cn(
      "w-full overflow-x-auto py-1 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-ring)]",
      "[&_.katex-display]:my-0 [&_.katex-display]:text-left",
      className,
    )}
    dangerouslySetInnerHTML={{
      __html: katex.renderToString(children, {
        throwOnError: false,
        displayMode: true,
        strict: false,
      }),
    }}
  />
);

type ExplanationProps = {
  intro: ReactNode;
  example: ReactNode;
  formula: string;
  tryThis: ReactNode[];
};

export const LessonExplanation = ({
  intro,
  example,
  formula,
  tryThis,
}: ExplanationProps) => (
  <div className="flex max-w-3xl flex-col gap-4">
    <p className="text-sm leading-6 text-muted-foreground">{intro}</p>
    <div className="flex flex-col gap-2">
      <h3>Worked example</h3>
      <div className="flex flex-col gap-2 text-sm leading-6 text-muted-foreground">
        {example}
      </div>
    </div>
    <div className="flex flex-col gap-2">
      <h3>Formula</h3>
      <MathBlock>{formula}</MathBlock>
    </div>
    <div className="flex flex-col gap-2">
      <h3>Try this</h3>
      <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-6 text-muted-foreground">
        {tryThis.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  </div>
);
