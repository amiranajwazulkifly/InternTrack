import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import EmptyState from "../../components/common/EmptyState";
import StatusBadge from "../../components/common/StatusBadge";
import { Alert, Card, Icon, PageHeader, Skeleton } from "../../components/ui";
import { getMyPlacement } from "../../services/placementService";
import type { StudentPlacement } from "../../types/placement";
import { formatDate } from "../../utils/date";

const placementMessages: Record<string, string> = {
  pending: "Your placement is waiting for coordinator approval.",
  approved: "Your internship placement has been approved.",
  rejected: "This placement was not approved.",
};

function PlacementPage() {
  const [placement, setPlacement] = useState<StudentPlacement | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => { getMyPlacement().then((response) => setPlacement(response.data)).catch((caught) => { if (axios.isAxiosError(caught) && caught.response?.status === 404) setPlacement(null); else setError("We couldn't load your placement details."); }).finally(() => setLoading(false)); }, []);

  return (
    <div className="app-page-enter">
      <PageHeader eyebrow="Internship outcome" title="My placement" description="View the status and confirmed details of your internship placement." />
      {loading ? <div aria-label="Loading placement" className="space-y-5"><Skeleton className="h-52" /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"><Skeleton className="h-28" /><Skeleton className="h-28" /><Skeleton className="h-28" /></div></div> : null}
      {!loading && error ? <Alert tone="error">{error}</Alert> : null}
      {!loading && !error && !placement ? <EmptyState icon="award" title="No placement yet" description="An approved placement will appear here. You can continue tracking accepted applications in the meantime." action={<Link className="font-semibold text-[var(--primary)] hover:underline" to="/student/applications">View applications</Link>} /> : null}
      {!loading && !error && placement ? <div className="space-y-6"><Card className="relative overflow-hidden p-6 sm:p-8"><div aria-hidden="true" className="absolute -right-16 -top-20 size-52 rounded-full bg-[var(--primary-soft)]" /><div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between"><div><p className="text-sm font-semibold text-[var(--primary)]">Internship placement</p><h2 className="mt-2 text-2xl font-bold sm:text-3xl">{placement.internship_title}</h2><p className="mt-2 text-lg text-[var(--text-muted)]">{placement.company_name}</p><p className="mt-5 max-w-xl text-sm leading-6 text-[var(--text-muted)]">{placementMessages[placement.status] || "See the status badge for the latest placement update."}</p></div><StatusBadge status={placement.status} /></div></Card><dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"><PlacementDetail icon="building" label="Company" value={placement.company_name} /><PlacementDetail icon="briefcase" label="Industry" value={placement.industry || "Not specified"} /><PlacementDetail icon="map-pin" label="Location" value={placement.location || placement.address || "Not specified"} /><PlacementDetail icon="wallet" label="Allowance" value={placement.allowance == null ? "Not specified" : `RM ${placement.allowance}`} /><PlacementDetail icon="calendar" label="Start date" value={formatDate(placement.start_date)} /><PlacementDetail icon="calendar" label="End date" value={formatDate(placement.end_date)} />{placement.coordinator_name ? <PlacementDetail icon="user" label="Coordinator" value={placement.coordinator_name} /> : null}{placement.approved_at ? <PlacementDetail icon="check-circle" label="Approved on" value={formatDate(placement.approved_at)} /> : null}</dl></div> : null}
    </div>
  );
}

function PlacementDetail({ icon, label, value }: { icon: "building" | "briefcase" | "map-pin" | "wallet" | "calendar" | "user" | "check-circle"; label: string; value: string }) { return <Card className="flex gap-3 p-5"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]"><Icon name={icon} size={18} /></span><div className="min-w-0"><dt className="text-sm text-[var(--text-muted)]">{label}</dt><dd className="mt-1 break-words font-semibold">{value}</dd></div></Card>; }

export default PlacementPage;
