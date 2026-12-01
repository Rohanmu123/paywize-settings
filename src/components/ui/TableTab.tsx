"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Pill tab above a table ("Active  4"): dark fill when selected, white with a hairline border otherwise. */
export function TableTab({ selected, onClick, children, className }: { selected: boolean; onClick: () => void; children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-3xl px-4 py-2.5 whitespace-pre",
        selected ? "bg-dark text-surface type-12b" : "border-[0.5px] border-border bg-surface text-text-primary type-12m hover:bg-background",
        className,
      )}
    >
      {children}
    </button>
  );
}
