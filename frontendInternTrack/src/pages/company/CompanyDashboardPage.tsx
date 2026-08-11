import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import EmptyState from "../../components/common/EmptyState";
import StatusBadge from "../../components/common/StatusBadge";
import { Alert, Card, Icon, PageHeader, Skeleton, StatCard } from "../../components/ui";
import { getCompanyDashboard } from "../../services/dashboardService";
import type { CompanyDashboardData } from "../../types/companyDashboard";
import { formatDate } from "../../utils/date";

function CompanyDashboardPage() {
  const [dashboard, setDashboard] = useState<CompanyDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => { getCompanyDashboard().then((response) => setDashboard(response.data)).catch(() => setError("We couldn't load the company dashboard.")).finally(() => setLoading(false)); }, []);

  if (loading) return <div aria-label="Loading company dashboard" className="space-y-6"><Skeleton className="h-24" /><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0,1,2,3].map((item) => <Skeleton className="h-32" key={item} />)}</div><Skeleton className="h-80" /></div>;
  if (error || !dashboard) return <Alert tone="error" title="Dashboard unavailable">{error || "Dashboard data is unavailable."}</Alert>;

  const needsReview = Number(dashboard.application_stats.submitted) + Number(dashboard.application_stats.under_review);
  return <div className="app-page-enter">
    <PageHeader eyebrow="Company overview" title={dashboard.profile.company_name} description="Manage your opportunities and respond to student applications." actions={<div className="flex gap-3"><Link className="inline-flex min-h-11 items-center rounded-xl border border-[var(--border-strong)] px-4 text-sm font-semibold hover:bg-[var(--surface-muted)]" to="/company/internships">Manage internships</Link><Link className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--primary)] px-4 text-sm font-semibold text-white hover:bg-[var(--primary-strong)]" to="/company/internships/new"><Icon name="plus" size={17} />Create internship</Link></div>} />
    <section aria-label="Company statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard label="Internships" value={dashboard.internship_stats.total_internships} detail="All opportunities" icon={<Icon name="briefcase" />} /><StatCard label="Open internships" value={dashboard.internship_stats.open_internships} detail="Accepting applications" icon={<Icon name="check-circle" />} /><StatCard label="Applications" value={dashboard.application_stats.total_applications} detail="Across all internships" icon={<Icon name="file" />} /><StatCard label="Require attention" value={needsReview} detail="Submitted or under review" icon={<Icon name="clock" />} /></section>
    <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]"><section className="ui-card p-5 sm:p-6"><div className="mb-5 flex items-center justify-between"><h2 className="text-lg font-bold">Recent applicants</h2><Link className="text-sm font-semibold text-[var(--primary)] hover:underline" to="/company/internships">View internships</Link></div>{dashboard.recent_applications.length === 0 ? <EmptyState icon="users" title="No applications yet" description="Applicants will appear after students apply to your open internships." /> : <div className="divide-y divide-[var(--border)]">{dashboard.recent_applications.map((application) => <article className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between" key={application.id}><div className="min-w-0"><h3 className="font-semibold">{application.student_name}</h3><p className="mt-1 text-sm text-[var(--text-muted)]">{application.internship_title} · {formatDate(application.applied_at)}</p></div><StatusBadge status={application.status} /></article>)}</div>}</section><Card className="p-5 sm:p-6"><p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">Next action</p><h2 className="mt-2 text-xl font-bold">{needsReview > 0 ? "Review waiting applicants" : "Keep opportunities current"}</h2><p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{needsReview > 0 ? `${needsReview} application${needsReview === 1 ? " needs" : "s need"} your attention.` : "Review your listings or create a new opportunity for students."}</p><Link className="mt-5 inline-flex min-h-10 items-center font-semibold text-[var(--primary)] hover:underline" to="/company/internships">Open internship manager</Link></Card></div>
  </div>;
}

export default CompanyDashboardPage;
