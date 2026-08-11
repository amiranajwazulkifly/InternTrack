import type { ReactNode } from "react";
import { cn } from "../../utils/cn";
import Icon from "./Icon";

type AlertTone = "error" | "success" | "info";

interface AlertProps {
  children: ReactNode;
  title?: string;
  tone?: AlertTone;
  className?: string;
}

const toneStyles: Record<AlertTone, string> = {
  error: "border-[color-mix(in_srgb,var(--danger)_25%,transparent)] bg-[var(--danger-soft)] text-[var(--danger)]",
  success: "border-[color-mix(in_srgb,var(--success)_25%,transparent)] bg-[var(--success-soft)] text-[var(--success)]",
  info: "border-[var(--border-strong)] bg-[var(--primary-soft)] text-[var(--text)]",
};

function Alert({ children, title, tone = "info", className }: AlertProps) {
  return (
    <div
      className={cn("flex gap-3 rounded-xl border px-4 py-3 text-sm", toneStyles[tone], className)}
      role={tone === "error" ? "alert" : "status"}
    >
      <Icon name={tone === "success" ? "check-circle" : "alert-circle"} size={18} className="mt-0.5 shrink-0" />
      <div>
        {title ? <p className="font-semibold">{title}</p> : null}
        <div className={cn(title && "mt-0.5", "leading-6")}>{children}</div>
      </div>
    </div>
  );
}

export default Alert;
