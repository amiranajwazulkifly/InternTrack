import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import EmptyState from "../../components/common/EmptyState";
import StatusBadge from "../../components/common/StatusBadge";
import { Alert, Button, Card, Icon, Modal, PageHeader, Skeleton } from "../../components/ui";
import { getMyApplications, withdrawApplication, type StudentApplication } from "../../services/applicationService";
import { formatDate } from "../../utils/date";

const statusDescriptions: Record<string, string> = {
  submitted: "Your application was sent to the company.",
  under_review: "The company is currently reviewing your application.",
  accepted: "The company accepted your application.",
  rejected: "The company did not select this application.",
  withdrawn: "You withdrew this application.",
};

function ApplicationsPage() {
  const [applications, setApplications] = useState<StudentApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [withdrawTarget, setWithdrawTarget] = useState<StudentApplication | null>(null);
  const [withdrawing, setWithdrawing] = useState(false);

  const loadApplications = useCallback(async () => {
    setLoading(true); setError("");
    try { const response = await getMyApplications(); setApplications(response.data); }
    catch (caught) { setError(axios.isAxiosError(caught) ? caught.response?.data?.message || "We couldn't load your applications." : "We couldn't load your applications."); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { getMyApplications().then((response) => setApplications(response.data)).catch((caught) => setError(axios.isAxiosError(caught) ? caught.response?.data?.message || "We couldn't load your applications." : "We couldn't load your applications.")).finally(() => setLoading(false)); }, []);

  const handleWithdraw = async () => {
    if (!withdrawTarget) return;
    setWithdrawing(true); setError(""); setMessage("");
    try {
      await withdrawApplication(withdrawTarget.id);
      setMessage("Application withdrawn successfully.");
      setWithdrawTarget(null);
      await loadApplications();
    } catch (caught) { setError(axios.isAxiosError(caught) ? caught.response?.data?.message || "We couldn't withdraw this application." : "We couldn't withdraw this application."); }
    finally { setWithdrawing(false); }
  };

  return (
    <div className="app-page-enter">
      <PageHeader eyebrow="Application tracker" title="My applications" description="Follow each application and manage withdrawals while they are still permitted." actions={<Link className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[var(--primary)] px-4 text-sm font-semibold text-white transition hover:bg-[var(--primary-strong)]" to="/student/internships">Browse internships</Link>} />
      {error ? <Alert className="mb-5" tone="error">{error} {applications.length === 0 ? <button className="font-semibold underline" onClick={() => void loadApplications()} type="button">Try again</button> : null}</Alert> : null}
      {message ? <Alert className="mb-5" tone="success">{message}</Alert> : null}
      {loading ? <div aria-label="Loading applications" className="space-y-4">{[0, 1, 2].map((item) => <Skeleton className="h-56" key={item} />)}</div> : null}
      {!loading && applications.length === 0 ? <EmptyState icon="file" title="No applications yet" description="When you apply for an internship, its current status will appear here." action={<Link className="font-semibold text-[var(--primary)] hover:underline" to="/student/internships">Find an internship</Link>} /> : null}
      {!loading && applications.length > 0 ? <div className="space-y-4">{applications.map((application) => <ApplicationCard application={application} key={application.id} onWithdraw={() => setWithdrawTarget(application)} />)}</div> : null}
      <Modal confirmLabel="Withdraw application" confirmLoading={withdrawing} confirmVariant="danger" description={withdrawTarget ? `Withdraw your application for ${withdrawTarget.title}? This action cannot be undone.` : undefined} onClose={() => !withdrawing && setWithdrawTarget(null)} onConfirm={() => void handleWithdraw()} open={Boolean(withdrawTarget)} title="Confirm withdrawal" />
    </div>
  );
}

function ApplicationCard({ application, onWithdraw }: { application: StudentApplication; onWithdraw: () => void }) {
  const canWithdraw = ["submitted", "under_review"].includes(application.status);
  return (
    <Card className="overflow-hidden p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div className="min-w-0"><p className="text-sm font-semibold text-[var(--primary)]">{application.company_name}</p><h2 className="mt-1 text-xl font-bold">{application.title}</h2></div><StatusBadge status={application.status} /></div>
      <div className="mt-5 grid gap-3 rounded-xl bg-[var(--surface-muted)] p-4 text-sm sm:grid-cols-3"><Detail icon="map-pin" label="Location" value={application.location || "Not specified"} /><Detail icon="calendar" label="Applied" value={formatDate(application.applied_at)} /><Detail icon="wallet" label="Allowance" value={application.allowance == null ? "Not specified" : `RM ${application.allowance}`} /></div>
      <div className="mt-5 flex gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--primary-soft)] text-[var(--primary)]"><Icon name="check-circle" size={17} /></span><div><p className="text-sm font-semibold">Current status</p><p className="mt-0.5 text-sm text-[var(--text-muted)]">{statusDescriptions[application.status] || "Check the status badge for the latest update."}</p></div></div>
      {application.cover_letter ? <details className="mt-5 border-t border-[var(--border)] pt-4"><summary className="cursor-pointer text-sm font-semibold">View cover letter</summary><p className="mt-3 whitespace-pre-line text-sm leading-6 text-[var(--text-muted)]">{application.cover_letter}</p></details> : null}
      <div className="mt-5 flex flex-col gap-2 border-t border-[var(--border)] pt-4 sm:flex-row sm:items-center sm:justify-between"><Link className="text-sm font-semibold text-[var(--primary)] hover:underline" to={`/student/internships/${application.internship_position_id}`}>View internship</Link>{canWithdraw ? <Button onClick={onWithdraw} size="sm" variant="danger">Withdraw application</Button> : <p className="text-xs text-[var(--text-muted)]">Withdrawal is only available while submitted or under review.</p>}</div>
    </Card>
  );
}

function Detail({ icon, label, value }: { icon: "map-pin" | "calendar" | "wallet"; label: string; value: string }) { return <div className="flex min-w-0 gap-2"><Icon className="mt-0.5 shrink-0 text-[var(--text-muted)]" name={icon} size={16} /><div className="min-w-0"><p className="text-xs text-[var(--text-muted)]">{label}</p><p className="truncate font-medium">{value}</p></div></div>; }

export default ApplicationsPage;
