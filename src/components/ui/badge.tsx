import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-emerald-500/20 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground",
        amber:
          "border-amber-500/25 bg-amber-500/15 text-amber-800 dark:text-amber-300",
        sky: "border-sky-500/25 bg-sky-500/15 text-sky-800 dark:text-sky-300",
        destructive:
          "border-red-500/25 bg-red-500/15 text-red-800 dark:text-red-300",
        outline: "border-border text-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
