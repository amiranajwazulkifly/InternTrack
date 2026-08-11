import type { HTMLAttributes } from "react";

import { cn } from "../../utils/cn";

export type BadgeTone = "neutral" | "pink" | "success" | "warning" | "danger" | "info";

const tones: Record<BadgeTone, string> = {
  neutral: "bg-[var(--surface-muted)] text-[var(--text-muted)]",
  pink: "bg-[var(--primary-soft)] text-[var(--primary-strong)] dark:text-pink-100",
  success: "bg-[var(--success-soft)] text-[var(--success)]",
  warning: "bg-[var(--warning-soft)] text-[var(--warning)]",
  danger: "bg-[var(--danger-soft)] text-[var(--danger)]",
  info: "bg-[var(--info-soft)] text-[var(--info)]",
};

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex min-h-6 items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}

export default Badge;
