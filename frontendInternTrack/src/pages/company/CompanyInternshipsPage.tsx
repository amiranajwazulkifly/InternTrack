import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import EmptyState from "../../components/common/EmptyState";
import StatusBadge from "../../components/common/StatusBadge";
import { Alert, Button, Card, Icon, Input, Modal, PageHeader, Select, Skeleton } from "../../components/ui";
import { closeInternship, getMyInternships, type Internship } from "../../services/internshipService";
import { getApiErrorMessage } from "../../utils/apiError";
import { formatDate } from "../../utils/date";

function CompanyInternshipsPage() {
  const locationState = useLocation().state as { message?: string } | null;
  const [internships, setInternships] = useState<Internship[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [closeTarget, setCloseTarget] = useState<Internship | null>(null);
  const [closing, setClosing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(locationState?.message || "");

  const load = async () => { setLoading(true); setError(""); try { const response = await getMyInternships(); setInternships(response.data); } catch (caught) { setError(getApiErrorMessage(caught, "We couldn't load your internships.")); } finally { setLoading(false); } };
  useEffect(() => { getMyInternships().then((response) => setInternships(response.data)).catch(() => setError("We couldn't load your internships.")).finally(() => setLoading(false)); }, []);

  const filtered = useMemo(() => internships.filter((item) => (!search.trim() || `${item.title} ${item.location || ""}`.toLowerCase().includes(search.trim().toLowerCase())) && (!status || item.status === status)), [internships, search, status]);
  const handleClose = async () => { if (!closeTarget) return; setClosing(true); setError(""); setMessage(""); try { await closeInternship(closeTarget.id); setMessage("Internship closed successfully."); setCloseTarget(null); await load(); } catch (caught) { setError(getApiErrorMessage(caught, "We couldn't close this internship.", "This internship is already closed.")); } finally { setClosing(false); } };

  return <div className="app-page-enter"><PageHeader eyebrow="Opportunity management" title="My internships" description="Create, update, and review applicants for your internship opportunities." actions={<Link className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--primary)] px-4 text-sm font-semibold text-white hover:bg-[var(--primary-strong)]" to="/company/internships/new"><Icon name="plus" size={17} />Create internship</Link>} />
    <Card className="mb-5 p-4"><div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_220px_auto]"><Input id="company-internship-search" label="Search listings" onChange={(event) => setSearch(event.target.value)} placeholder="Title or location" type="search" value={search} /><Select id="company-internship-status" label="Status" onChange={(event) => setStatus(event.target.value)} value={status}><option value="">All statuses</option><option value="draft">Draft</option><option value="open">Open</option><option value="closed">Closed</option><option value="filled">Filled</option></Select><Button className="self-end" disabled={!search && !status} onClick={() => { setSearch(""); setStatus(""); }} variant="ghost">Reset</Button></div></Card>
    {error ? <Alert className="mb-5" tone="error">{error}</Alert> : null}{message ? <Alert className="mb-5" tone="success">{message}</Alert> : null}
    <p aria-live="polite" className="mb-4 text-sm text-[var(--text-muted)]">{loading ? "Loading internships…" : `${filtered.length} of ${internships.length} listings`}</p>
    {loading ? <div className="space-y-4">{[0,1,2].map((item) => <Skeleton className="h-56" key={item} />)}</div> : null}
    {!loading && filtered.length === 0 ? <EmptyState title={internships.length ? "No listings match your filters" : "No internships created yet"} description={internships.length ? "Try clearing your search or status filter." : "Create your first internship opportunity to start receiving applications."} action={internships.length ? <Button onClick={() => { setSearch(""); setStatus(""); }} variant="outline">Clear filters</Button> : <Link className="font-semibold text-[var(--primary)] hover:underline" to="/company/internships/new">Create internship</Link>} /> : null}
    {!loading && filtered.length ? <div className="space-y-4">{filtered.map((internship) => <Card className="p-5 sm:p-6" key={internship.id}><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div className="min-w-0"><h2 className="text-xl font-bold">{internship.title}</h2><p className="mt-1 text-sm text-[var(--text-muted)]">{internship.location || "Location not specified"}</p></div><StatusBadge status={internship.status} /></div><dl className="mt-5 grid gap-3 rounded-xl bg-[var(--surface-muted)] p-4 text-sm sm:grid-cols-3"><Meta label="Positions" value={String(internship.positions_available)} /><Meta label="Closing date" value={internship.application_deadline ? formatDate(internship.application_deadline) : "Not specified"} /><Meta label="Allowance" value={internship.allowance == null ? "Not specified" : `RM ${internship.allowance}`} /></dl><div className="mt-5 flex flex-col gap-2 border-t border-[var(--border)] pt-4 sm:flex-row sm:flex-wrap"><Link className="inline-flex min-h-10 items-center justify-center rounded-xl border border-[var(--border-strong)] px-4 text-sm font-semibold hover:bg-[var(--surface-muted)]" to={`/company/internships/${internship.id}/applications`}>View applicants</Link><Link className="inline-flex min-h-10 items-center justify-center rounded-xl border border-[var(--border-strong)] px-4 text-sm font-semibold hover:bg-[var(--surface-muted)]" to={`/company/internships/${internship.id}/edit`}>Edit listing</Link>{internship.status !== "closed" ? <Button onClick={() => setCloseTarget(internship)} size="sm" variant="danger">Close internship</Button> : <p className="self-center text-xs text-[var(--text-muted)]">Closed listings no longer accept applications.</p>}</div></Card>)}</div> : null}
    <Modal confirmLabel="Close internship" confirmLoading={closing} confirmVariant="danger" description={closeTarget ? `Close “${closeTarget.title}”? Students will no longer be able to apply.` : undefined} onClose={() => !closing && setCloseTarget(null)} onConfirm={() => void handleClose()} open={Boolean(closeTarget)} title="Confirm closure" />
  </div>;
}

function Meta({ label, value }: { label: string; value: string }) { return <div><dt className="text-xs text-[var(--text-muted)]">{label}</dt><dd className="mt-1 font-semibold">{value}</dd></div>; }
export default CompanyInternshipsPage;
