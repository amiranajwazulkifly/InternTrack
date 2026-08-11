import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: ReactNode;
  detail?: string;
  icon?: ReactNode;
}

function StatCard({ detail, icon, label, value }: StatCardProps) {
  return (
    <article className="ui-card p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[var(--text-muted)]">{label}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight">{value}</p>
        </div>
        {icon && (
          <span className="flex size-10 items-center justify-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]">
            {icon}
          </span>
        )}
      </div>
      {detail && (
        <p className="mt-3 text-xs text-[var(--text-muted)]">{detail}</p>
      )}
    </article>
  );
}

export default StatCard;
