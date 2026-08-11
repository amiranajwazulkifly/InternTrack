import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import EmptyState from "../../components/common/EmptyState";
import StatusBadge from "../../components/common/StatusBadge";
import { Alert, Card, Icon, PageHeader, Skeleton, StatCard } from "../../components/ui";
import { getStudentDashboard } from "../../services/dashboardService";
import type { StudentDashboardData } from "../../types/dashboard";
import { formatDate } from "../../utils/date";

function StudentDashboardPage() {
  const [dashboard, setDashboard] = useState<StudentDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getStudentDashboard();
      setDashboard(response.data);
    } catch {
      setError("We couldn't load your dashboard. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getStudentDashboard()
      .then((response) => setDashboard(response.data))
      .catch(() => setError("We couldn't load your dashboard. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div aria-label="Loading dashboard" className="space-y-8"><Skeleton className="h-24" /><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map((item) => <Skeleton className="h-32" key={item} />)}</div><div className="grid gap-6 xl:grid-cols-2"><Skeleton className="h-80" /><Skeleton className="h-80" /></div></div>;
  }

  if (error || !dashboard) {
    return <div className="mx-auto max-w-2xl py-12"><Alert tone="error" title="Dashboard unavailable">{error || "Dashboard data is unavailable."}</Alert><button className="mt-4 font-semibold text-[var(--primary)] hover:underline" onClick={() => void loadDashboard()} type="button">Try again</button></div>;
  }

  const nextAction = dashboard.placement
    ? { title: "Review your placement", description: "Your placement details are ready to view.", to: "/student/placement", label: "View placement" }
    : Number(dashboard.stats.total_applications) === 0
      ? { title: "Start your internship search", description: "Browse open positions and submit your first application.", to: "/student/internships", label: "Browse internships" }
      : { title: "Keep track of your applications", description: "Review the latest status from each company.", to: "/student/applications", label: "View applications" };

  return (
    <div className="app-page-enter">
      <PageHeader eyebrow="Student overview" title={`Welcome back, ${dashboard.profile.name}`} description="Track your applications and take the next step in your internship journey." actions={<Link className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--primary)] px-4 text-sm font-semibold text-white transition hover:bg-[var(--primary-strong)]" to="/student/internships">Browse internships</Link>} />

      <section aria-label="Application statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard detail="All applications submitted" icon={<Icon name="file" />} label="Applications" value={dashboard.stats.total_applications} />
        <StatCard detail="Awaiting company review" icon={<Icon name="clock" />} label="Submitted" value={dashboard.stats.submitted} />
        <StatCard detail="Currently being considered" icon={<Icon name="search" />} label="Under review" value={dashboard.stats.under_review} />
        <StatCard detail="Offers received" icon={<Icon name="check-circle" />} label="Accepted" value={dashboard.stats.accepted} />
      </section>

      <Card className="mt-6 flex flex-col gap-5 overflow-hidden p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex min-w-0 gap-4"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--primary-soft)] text-[var(--primary)]"><Icon name="award" /></span><div><p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">Recommended next action</p><h2 className="mt-1 text-lg font-bold">{nextAction.title}</h2><p className="mt-1 text-sm text-[var(--text-muted)]">{nextAction.description}</p></div></div>
        <Link className="inline-flex min-h-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] px-4 text-sm font-semibold transition hover:border-[var(--primary)] hover:bg-[var(--primary-soft)]" to={nextAction.to}>{nextAction.label}</Link>
      </Card>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section aria-labelledby="recent-applications-title" className="ui-card p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3"><h2 className="text-lg font-bold" id="recent-applications-title">Recent applications</h2><Link className="text-sm font-semibold text-[var(--primary)] hover:underline" to="/student/applications">View all</Link></div>
          {dashboard.recent_applications.length === 0 ? <EmptyState title="No applications yet" description="Your submitted applications will appear here." action={<Link className="font-semibold text-[var(--primary)] hover:underline" to="/student/internships">Find an internship</Link>} /> : <div className="divide-y divide-[var(--border)]">{dashboard.recent_applications.map((application) => <article className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between" key={application.id}><div className="min-w-0"><h3 className="truncate font-semibold">{application.internship_title}</h3><p className="mt-1 text-sm text-[var(--text-muted)]">{application.company_name} · Applied {formatDate(application.applied_at)}</p></div><StatusBadge status={application.status} /></article>)}</div>}
        </section>

        <section aria-labelledby="placement-title" className="ui-card p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3"><h2 className="text-lg font-bold" id="placement-title">Current placement</h2>{dashboard.placement ? <Link className="text-sm font-semibold text-[var(--primary)] hover:underline" to="/student/placement">View details</Link> : null}</div>
          {dashboard.placement ? <div><div className="flex items-start justify-between gap-4"><div><h3 className="text-xl font-bold">{dashboard.placement.internship_title}</h3><p className="mt-1 text-[var(--text-muted)]">{dashboard.placement.company_name}</p></div><StatusBadge status={dashboard.placement.status} /></div><dl className="mt-6 grid gap-4 rounded-xl bg-[var(--surface-muted)] p-4 sm:grid-cols-2"><div><dt className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">Starts</dt><dd className="mt-1 font-semibold">{formatDate(dashboard.placement.start_date)}</dd></div><div><dt className="text-xs font-medium uppercase tracking-wide text-[var(--text-muted)]">Ends</dt><dd className="mt-1 font-semibold">{formatDate(dashboard.placement.end_date)}</dd></div></dl></div> : <EmptyState icon="award" title="No approved placement yet" description="When a placement is approved, its dates and company details will appear here." />}
        </section>
      </div>
    </div>
  );
}

export default StudentDashboardPage;
