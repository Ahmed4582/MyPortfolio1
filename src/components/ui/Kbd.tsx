import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export const Kbd = ({ children, className }: { children: ReactNode; className?: string }) => (
  <kbd className={cn("inline-flex h-5 min-w-5 items-center justify-center rounded border border-line-strong bg-fg/[0.04] px-1.5 font-mono text-[0.625rem] font-medium text-muted", className)}>
    {children}
  </kbd>
);

