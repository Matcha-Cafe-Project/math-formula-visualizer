import type { ReactNode } from "react";

import { cn } from "../lib/cn.ts";

type Props = {
  children: ReactNode;
  className?: string;
};

export const Tag = ({ children, className }: Props) => (
  <span
    className={cn(
      "inline-flex items-center bg-layer-hover px-2 py-1 text-xs leading-4 text-muted-foreground",
      className,
    )}
  >
    {children}
  </span>
);
