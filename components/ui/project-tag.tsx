import { cn } from "@/lib/utils";
import React from "react";

interface ProjectTagProps {
  variant: "featured" | "tech";
  children: React.ReactNode;
  className?: string;
}

export function ProjectTag({ variant, children, className }: ProjectTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-mono transition-[transform,background-color] duration-200",
        variant === "featured" && [
          "px-1.5 py-0.5 text-[10px] uppercase tracking-wider",
          "border border-border/50 text-muted-foreground",
        ],
        variant === "tech" && [
          "px-3 py-1 text-xs",
          "bg-primary/10 text-primary",
          "hover:scale-105 hover:bg-primary/15 cursor-default",
        ],
        className
      )}
    >
      {children}
    </span>
  );
}
