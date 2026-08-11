import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import EmptyState from "../../components/common/EmptyState";
import StatusBadge from "../../components/common/StatusBadge";
import { Alert, Button, Card, Icon, Input, PageHeader, Select, Skeleton } from "../../components/ui";
import { getCoordinatorStudents } from "../../services/coordinatorService";
import type { CoordinatorStudent } from "../../types/coordinator";
import { getApiErrorMessage } from "../../utils/apiError";

function CoordinatorStudentsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [status, setStatus] = useState(searchParams.get("status") || "");
  const [students, setStudents] = useState<CoordinatorStudent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    getCoordinatorStudents({
        search: searchParams.get("search") || undefined,
        status: (searchParams.get("status") as "active" | "inactive" | null) || undefined,
      })
      .then((response) => { if (active) setStudents(response.data); })
      .catch((caught) => { if (active) setError(getApiErrorMessage(caught, "We couldn't load the student directory.")); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [searchParams, reloadKey]);

  const applyFilters = (event?: FormEvent) => {
    event?.preventDefault();
    setLoading(true); setError("");
    const next = new URLSearchParams();
    if (search.trim()) next.set("search", search.trim());
    if (status) next.set("status", status);
    setSearchParams(next);
    setReloadKey((key) => key + 1);
  };

  const clearFilters = () => { setSearch(""); setStatus(""); setLoading(true); setError(""); setSearchParams({}); setReloadKey((key) => key + 1); };
  const retry = () => { setLoading(true); setError(""); setReloadKey((key) => key + 1); };
  const hasFilters = Boolean(searchParams.get("search") || searchParams.get("status"));

  return (
    <div className="app-page-enter">
      <PageHeader eyebrow="Student management" title="Students" description="Find student records and update permitted academic and internship profile information." />
      <Card className="mb-6 p-4 sm:p-5">
        <form className="grid gap-4 md:grid-cols-[minmax(0,1fr)_13rem_auto] md:items-end" onSubmit={applyFilters}>
          <Input id="student-search" label="Search students" onChange={(event) => setSearch(event.target.value)} placeholder="Name, email, student number, programme…" value={search} />
          <Select id="student-status" label="Account status" onChange={(event) => setStatus(event.target.value)} value={status}>
            <option value="">All statuses</option><option value="active">Active</option><option value="inactive">Inactive</option>
          </Select>
          <div className="flex gap-2"><Button className="flex-1 md:flex-none" type="submit"><Icon name="search" size={17} />Search</Button>{hasFilters ? <Button onClick={clearFilters} variant="outline">Clear</Button> : null}</div>
        </form>
      </Card>

      {error ? <Alert className="mb-5" tone="error">{error}<div className="mt-3"><Button onClick={retry} size="sm" variant="outline">Retry</Button></div></Alert> : null}
      <p aria-live="polite" className="mb-4 text-sm text-[var(--text-muted)]">{loading ? "Loading students…" : `${students.length} ${students.length === 1 ? "student" : "students"} found`}</p>
      {loading ? <DirectorySkeleton /> : null}
      {!loading && !error && students.length === 0 ? <EmptyState action={hasFilters ? <Button onClick={clearFilters} variant="outline">Clear filters</Button> : undefined} icon="graduation" title={hasFilters ? "No matching students" : "No students registered"} description={hasFilters ? "Try a different name, email, student number, programme, faculty, or status." : "Student records will appear here once accounts are registered."} /> : null}
      {!loading && students.length > 0 ? (
        <>
          <div className="hidden overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] lg:block">
            <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="bg-[var(--surface-muted)] text-xs uppercase tracking-wider text-[var(--text-muted)]"><tr><th className="px-5 py-4">Student</th><th className="px-5 py-4">Student ID</th><th className="px-5 py-4">Programme / Faculty</th><th className="px-5 py-4">Status</th><th className="px-5 py-4 text-right">Action</th></tr></thead><tbody className="divide-y divide-[var(--border)]">{students.map((student) => <tr key={student.student_id}><td className="px-5 py-4"><p className="font-bold">{student.name}</p><p className="mt-1 text-[var(--text-muted)]">{student.email}</p></td><td className="px-5 py-4 font-medium">{student.student_no}</td><td className="px-5 py-4"><p>{student.programme}</p><p className="mt-1 text-[var(--text-muted)]">{student.faculty}</p></td><td className="px-5 py-4"><StatusBadge status={student.status} /></td><td className="px-5 py-4 text-right"><Button onClick={() => navigate(`/coordinator/students/${student.student_id}`)} size="sm" variant="outline">View / update</Button></td></tr>)}</tbody></table></div>
          </div>
          <div className="grid gap-4 lg:hidden">{students.map((student) => <Card className="p-5" key={student.student_id}><div className="flex items-start justify-between gap-3"><div className="min-w-0"><h2 className="break-words text-lg font-bold">{student.name}</h2><p className="mt-1 break-all text-sm text-[var(--text-muted)]">{student.email}</p></div><StatusBadge status={student.status} /></div><dl className="mt-4 grid gap-3 rounded-xl bg-[var(--surface-muted)] p-4 text-sm sm:grid-cols-2"><Info label="Student ID" value={student.student_no} /><Info label="Programme" value={student.programme} /><Info label="Faculty" value={student.faculty} /><Info label="Phone" value={student.phone || "Not specified"} /></dl><Button className="mt-4 w-full" onClick={() => navigate(`/coordinator/students/${student.student_id}`)} variant="outline">View / update student</Button></Card>)}</div>
        </>
      ) : null}
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) { return <div className="min-w-0"><dt className="text-xs text-[var(--text-muted)]">{label}</dt><dd className="break-words font-semibold">{value}</dd></div>; }
function DirectorySkeleton() { return <div className="space-y-3">{[0, 1, 2, 3].map((item) => <Skeleton className="h-24" key={item} />)}</div>; }

export default CoordinatorStudentsPage;
