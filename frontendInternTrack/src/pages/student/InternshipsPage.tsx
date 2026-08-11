import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

import EmptyState from "../../components/common/EmptyState";
import StatusBadge from "../../components/common/StatusBadge";
import { Alert, Button, Card, Icon, Input, PageHeader, Skeleton } from "../../components/ui";
import { getInternships, type Internship } from "../../services/internshipService";
import { formatDate } from "../../utils/date";

interface ActiveFilters { search?: string; location?: string; min_allowance?: number }

function InternshipsPage() {
  const [internships, setInternships] = useState<Internship[]>([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [minAllowance, setMinAllowance] = useState("");
  const [activeFilters, setActiveFilters] = useState<ActiveFilters>({});
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadInternships = async (filters: ActiveFilters = {}) => {
    setLoading(true);
    setError("");
    try {
      const response = await getInternships(filters);
      setInternships(response.data);
      setActiveFilters(filters);
    } catch {
      setError("We couldn't load internships. Check your connection and try again.");
    } finally { setLoading(false); }
  };

  useEffect(() => {
    getInternships().then((response) => setInternships(response.data)).catch(() => setError("We couldn't load internships. Check your connection and try again.")).finally(() => setLoading(false));
  }, []);

  const handleSearch = async (event: FormEvent) => {
    event.preventDefault();
    await loadInternships({ search: search.trim() || undefined, location: location.trim() || undefined, min_allowance: minAllowance ? Number(minAllowance) : undefined });
    setFiltersOpen(false);
  };

  const clearFilters = async () => {
    setSearch(""); setLocation(""); setMinAllowance("");
    await loadInternships();
  };

  const removeFilter = async (key: keyof ActiveFilters) => {
    const next = { ...activeFilters };
    delete next[key];
    if (key === "search") setSearch("");
    if (key === "location") setLocation("");
    if (key === "min_allowance") setMinAllowance("");
    await loadInternships(next);
  };

  const filterCount = Object.values(activeFilters).filter((value) => value !== undefined).length;

  return (
    <div className="app-page-enter">
      <PageHeader eyebrow="Opportunities" title="Browse internships" description="Search open opportunities and compare the details that matter to you." actions={<Button className="md:hidden" onClick={() => setFiltersOpen((open) => !open)} variant="outline"><Icon name="filter" size={17} />Filters{filterCount ? ` (${filterCount})` : ""}</Button>} />

      <form className={`ui-card mb-5 p-4 sm:p-5 ${filtersOpen ? "block" : "hidden md:block"}`} onSubmit={handleSearch}>
        <div className="grid gap-4 md:grid-cols-3">
          <Input id="internship-search" label="Search" onChange={(event) => setSearch(event.target.value)} placeholder="Position or company" type="search" value={search} />
          <Input id="internship-location" label="Location" onChange={(event) => setLocation(event.target.value)} placeholder="e.g. Kuala Lumpur" value={location} />
          <Input id="internship-allowance" label="Minimum allowance (RM)" min="0" onChange={(event) => setMinAllowance(event.target.value)} placeholder="e.g. 800" type="number" value={minAllowance} />
        </div>
        <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"><Button disabled={filterCount === 0 && !search && !location && !minAllowance} onClick={() => void clearFilters()} type="button" variant="ghost">Clear all</Button><Button loading={loading} type="submit"><Icon name="search" size={17} />Apply filters</Button></div>
      </form>

      {filterCount > 0 ? <div aria-label="Active filters" className="mb-5 flex flex-wrap items-center gap-2"><span className="text-sm font-medium text-[var(--text-muted)]">Active filters:</span>{activeFilters.search ? <FilterChip label={`Search: ${activeFilters.search}`} onRemove={() => void removeFilter("search")} /> : null}{activeFilters.location ? <FilterChip label={`Location: ${activeFilters.location}`} onRemove={() => void removeFilter("location")} /> : null}{activeFilters.min_allowance !== undefined ? <FilterChip label={`From RM ${activeFilters.min_allowance}`} onRemove={() => void removeFilter("min_allowance")} /> : null}<button className="ml-1 text-sm font-semibold text-[var(--primary)] hover:underline" onClick={() => void clearFilters()} type="button">Clear all</button></div> : null}

      <div className="mb-4 flex items-center justify-between"><p aria-live="polite" className="text-sm text-[var(--text-muted)]">{loading ? "Loading opportunities…" : `${internships.length} ${internships.length === 1 ? "opportunity" : "opportunities"} found`}</p></div>
      {error ? <Alert className="mb-5" tone="error">{error} <button className="font-semibold underline" onClick={() => void loadInternships(activeFilters)} type="button">Try again</button></Alert> : null}
      {loading ? <div className="grid gap-5 lg:grid-cols-2">{[0, 1, 2, 3].map((item) => <Skeleton className="h-80" key={item} />)}</div> : null}
      {!loading && !error && internships.length === 0 ? <EmptyState icon="search" title="No internships match your filters" description="Try changing or clearing a filter to see more opportunities." action={filterCount ? <Button onClick={() => void clearFilters()} variant="outline">Clear filters</Button> : undefined} /> : null}
      {!loading && !error && internships.length > 0 ? <div className="grid gap-5 lg:grid-cols-2">{internships.map((internship) => <InternshipCard internship={internship} key={internship.id} />)}</div> : null}
    </div>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return <span className="inline-flex max-w-full items-center gap-1 rounded-full bg-[var(--primary-soft)] py-1 pl-3 pr-1 text-sm font-medium text-[var(--primary-strong)]"><span className="truncate">{label}</span><button aria-label={`Remove ${label} filter`} className="grid size-7 shrink-0 place-items-center rounded-full hover:bg-black/5 dark:hover:bg-white/10" onClick={onRemove} type="button"><Icon name="x" size={14} /></button></span>;
}

function InternshipCard({ internship }: { internship: Internship }) {
  return (
    <Card className="group flex min-w-0 flex-col p-5 transition duration-200 hover:-translate-y-0.5 hover:border-[var(--primary)] hover:shadow-[var(--shadow-md)] sm:p-6">
      <div className="flex items-start justify-between gap-4"><div className="min-w-0"><p className="text-sm font-semibold text-[var(--primary)]">{internship.company_name}</p><h2 className="mt-1 text-xl font-bold leading-snug">{internship.title}</h2></div><StatusBadge status={internship.status} /></div>
      <p className="mt-4 line-clamp-3 text-sm leading-6 text-[var(--text-muted)]">{internship.description}</p>
      <dl className="mt-5 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
        <Meta icon="map-pin" label="Location" value={internship.location || "Not specified"} />
        <Meta icon="wallet" label="Allowance" value={internship.allowance == null ? "Not specified" : `RM ${internship.allowance}`} />
        <Meta icon="clock" label="Duration" value={internship.duration_months == null ? "Not specified" : `${internship.duration_months} months`} />
        <Meta icon="calendar" label="Closing date" value={internship.application_deadline ? formatDate(internship.application_deadline) : "Not specified"} />
      </dl>
      <Link className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--border-strong)] px-4 text-sm font-semibold transition group-hover:border-[var(--primary)] group-hover:bg-[var(--primary-soft)]" to={`/student/internships/${internship.id}`}>View details</Link>
    </Card>
  );
}

function Meta({ icon, label, value }: { icon: "map-pin" | "wallet" | "clock" | "calendar"; label: string; value: string }) {
  return <div className="flex gap-2"><Icon className="mt-0.5 shrink-0 text-[var(--text-muted)]" name={icon} size={17} /><div className="min-w-0"><dt className="text-xs text-[var(--text-muted)]">{label}</dt><dd className="truncate font-medium">{value}</dd></div></div>;
}

export default InternshipsPage;
