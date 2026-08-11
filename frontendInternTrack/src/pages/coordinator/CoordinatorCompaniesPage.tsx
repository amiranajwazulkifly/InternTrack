import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";

import EmptyState from "../../components/common/EmptyState";
import StatusBadge from "../../components/common/StatusBadge";
import { Alert, Button, Card, Icon, Input, PageHeader, Select, Skeleton } from "../../components/ui";
import { getCoordinatorCompanies } from "../../services/coordinatorService";
import type { CoordinatorCompany } from "../../types/coordinator";
import { getApiErrorMessage } from "../../utils/apiError";

function CoordinatorCompaniesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [status, setStatus] = useState(searchParams.get("status") || "");
  const [companies, setCompanies] = useState<CoordinatorCompany[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    getCoordinatorCompanies({ search: searchParams.get("search") || undefined, status: (searchParams.get("status") as "pending" | "approved" | "rejected" | null) || undefined })
      .then((response) => { if (active) setCompanies(response.data); })
      .catch((caught) => { if (active) setError(getApiErrorMessage(caught, "We couldn't load the company directory.")); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [searchParams, reloadKey]);
  const applyFilters = (event: FormEvent) => { event.preventDefault(); setLoading(true); setError(""); const next = new URLSearchParams(); if (search.trim()) next.set("search", search.trim()); if (status) next.set("status", status); setSearchParams(next); setReloadKey((key) => key + 1); };
  const clearFilters = () => { setSearch(""); setStatus(""); setLoading(true); setError(""); setSearchParams({}); setReloadKey((key) => key + 1); };
  const retry = () => { setLoading(true); setError(""); setReloadKey((key) => key + 1); };
  const hasFilters = Boolean(searchParams.get("search") || searchParams.get("status"));

  return <div className="app-page-enter"><PageHeader eyebrow="Registered organizations" title="Companies" description="Browse approved company information and account status. This directory is read-only." />
    <Card className="mb-6 p-4 sm:p-5"><form className="grid gap-4 md:grid-cols-[minmax(0,1fr)_13rem_auto] md:items-end" onSubmit={applyFilters}><Input id="company-search" label="Search companies" onChange={(event) => setSearch(event.target.value)} placeholder="Company, email, contact, location…" value={search} /><Select id="company-status" label="Company status" onChange={(event) => setStatus(event.target.value)} value={status}><option value="">All statuses</option><option value="approved">Approved</option><option value="pending">Pending</option><option value="rejected">Rejected</option></Select><div className="flex gap-2"><Button className="flex-1 md:flex-none" type="submit"><Icon name="search" size={17} />Search</Button>{hasFilters ? <Button onClick={clearFilters} variant="outline">Clear</Button> : null}</div></form></Card>
    {error ? <Alert className="mb-5" tone="error">{error}<div className="mt-3"><Button onClick={retry} size="sm" variant="outline">Retry</Button></div></Alert> : null}<p aria-live="polite" className="mb-4 text-sm text-[var(--text-muted)]">{loading ? "Loading companies…" : `${companies.length} ${companies.length === 1 ? "company" : "companies"} found`}</p>
    {loading ? <div className="space-y-3">{[0,1,2,3].map((item) => <Skeleton className="h-28" key={item} />)}</div> : null}
    {!loading && !error && companies.length === 0 ? <EmptyState action={hasFilters ? <Button onClick={clearFilters} variant="outline">Clear filters</Button> : undefined} icon="building" title={hasFilters ? "No matching companies" : "No companies registered"} description={hasFilters ? "Try a different company name, email, contact, location, industry, or status." : "Registered companies will appear here."} /> : null}
    {!loading && companies.length > 0 ? <><div className="hidden overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] lg:block"><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-[var(--surface-muted)] text-xs uppercase tracking-wider text-[var(--text-muted)]"><tr><th className="px-5 py-4">Company</th><th className="px-5 py-4">Contact</th><th className="px-5 py-4">Location</th><th className="px-5 py-4">Company status</th><th className="px-5 py-4">Account</th></tr></thead><tbody className="divide-y divide-[var(--border)]">{companies.map((company) => <tr key={company.company_id}><td className="px-5 py-4"><p className="font-bold">{company.company_name}</p><p className="mt-1 text-[var(--text-muted)]">{company.industry || "Industry not specified"}</p>{company.website ? <a className="mt-1 inline-block break-all text-[var(--primary)] underline-offset-2 hover:underline" href={company.website} rel="noreferrer" target="_blank">{company.website}</a> : null}</td><td className="px-5 py-4"><p>{company.contact_name}</p><p className="mt-1 break-all text-[var(--text-muted)]">{company.email}</p><p className="mt-1 text-[var(--text-muted)]">{company.phone || "Phone not specified"}</p></td><td className="max-w-xs px-5 py-4 text-[var(--text-muted)]">{company.address || "Not specified"}</td><td className="px-5 py-4"><StatusBadge status={company.company_status} /></td><td className="px-5 py-4"><StatusBadge status={company.account_status} /></td></tr>)}</tbody></table></div></div><div className="grid gap-4 lg:hidden">{companies.map((company) => <Card className="p-5" key={company.company_id}><div className="flex items-start justify-between gap-3"><div className="min-w-0"><h2 className="break-words text-lg font-bold">{company.company_name}</h2><p className="mt-1 text-sm text-[var(--text-muted)]">{company.industry || "Industry not specified"}</p></div><StatusBadge status={company.company_status} /></div><dl className="mt-4 grid gap-3 rounded-xl bg-[var(--surface-muted)] p-4 text-sm sm:grid-cols-2"><Info label="Contact person" value={company.contact_name} /><Info label="Email" value={company.email} /><Info label="Phone" value={company.phone || "Not specified"} /><Info label="Account status" value={company.account_status === "active" ? "Active" : "Inactive"} /><Info label="Address" value={company.address || "Not specified"} /></dl>{company.description ? <p className="mt-4 text-sm leading-6 text-[var(--text-muted)]">{company.description}</p> : null}{company.website ? <a className="mt-4 inline-block break-all text-sm font-semibold text-[var(--primary)] hover:underline" href={company.website} rel="noreferrer" target="_blank">Visit company website</a> : null}</Card>)}</div></> : null}
  </div>;
}

function Info({ label, value }: { label: string; value: string }) { return <div className="min-w-0"><dt className="text-xs text-[var(--text-muted)]">{label}</dt><dd className="break-words font-semibold">{value}</dd></div>; }
export default CoordinatorCompaniesPage;
