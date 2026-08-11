import Badge, { type BadgeTone } from "../ui/Badge";

interface StatusBadgeProps {
  status: string;
}

const statusTones: Record<string, BadgeTone> = {
  accepted: "success",
  active: "success",
  approved: "success",
  completed: "success",
  open: "success",
  pending: "warning",
  submitted: "info",
  under_review: "warning",
  rejected: "danger",
  inactive: "danger",
  closed: "neutral",
  draft: "neutral",
  withdrawn: "neutral",
  filled: "pink",
};

function StatusBadge({ status }: StatusBadgeProps) {
  const label = status
    .replaceAll("_", " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());

  return <Badge tone={statusTones[status.toLowerCase()] || "neutral"}>{label}</Badge>;
}

export default StatusBadge;
