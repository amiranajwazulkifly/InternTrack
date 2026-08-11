import type { ReactNode } from "react";

import Icon, { type IconName } from "../ui/Icon";

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: IconName;
}

function EmptyState({
  action,
  description,
  icon = "briefcase",
  title,
}: EmptyStateProps) {
  return (
    <div className="ui-card px-6 py-10 text-center sm:px-10">
      <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
        <Icon name={icon} size={23} />
      </span>
      <h2 className="mt-4 text-lg font-bold">{title}</h2>
      {description && (
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[var(--text-muted)]">
          {description}
        </p>
      )}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

export default EmptyState;
