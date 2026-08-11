import type { HTMLAttributes } from "react";

import { cn } from "../../utils/cn";

function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-md bg-[var(--surface-elevated)]",
        "animate-[skeleton-pulse_1.5s_ease-in-out_infinite]",
        className,
      )}
      {...props}
    />
  );
}

export default Skeleton;
