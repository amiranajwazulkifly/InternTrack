import { useEffect, useState, type FormEvent } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom";

import StatusBadge from "../../components/common/StatusBadge";
import { Alert, Button, Card, Icon, Modal, Skeleton, Textarea } from "../../components/ui";
import { applyForInternship, getMyApplications, type StudentApplication } from "../../services/applicationService";
import { getInternshipById, type Internship } from "../../services/internshipService";
import { formatDate } from "../../utils/date";

function InternshipDetailsPage() {
  const { id } = useParams();
  const [internship, setInternship] = useState<Internship | null>(null);
  const [existingApplication, setExistingApplication] = useState<StudentApplication | null>(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const load = async () => {
      if (!id || Number.isNaN(Number(id))) { setError("This internship link is invalid."); setLoading(false); return; }
      try {
        const [internshipResult, applicationsResult] = await Promise.allSettled([getInternshipById(Number(id)), getMyApplications()]);
        if (internshipResult.status === "rejected") throw internshipResult.reason;
        setInternship(internshipResult.value.data);
        if (applicationsResult.status === "fulfilled") {
          setExistingApplication(applicationsResult.value.data.find((application) => application.internship_position_id === Number(id)) || null);
        }
      } catch { setError("We couldn't load this internship. It may no longer be available."); }
      finally { setLoading(false); }
    };
    void load();
  }, [id]);

  const openConfirmation = (event: FormEvent) => {
    event.preventDefault();
    if (internship && internship.status === "open" && !existingApplication && !success) setConfirmOpen(true);
  };

  const handleApply = async () => {
    if (!internship) return;
    setSubmitting(true); setError(""); setSuccess("");
    try {
      const response = await applyForInternship({ internship_position_id: internship.id, cover_letter: coverLetter.trim() || undefined });
      setExistingApplication(response.data);
      setSuccess(response.message || "Application submitted successfully.");
      setCoverLetter("");
      setConfirmOpen(false);
    } catch (caught: unknown) {
      const status = axios.isAxiosError(caught) ? caught.response?.status : undefined;
      const message = axios.isAxiosError<{ message?: string }>(caught) ? caught.response?.data?.message : undefined;
      setError(status === 409 ? "You already have an application for this internship." : message || "We couldn't submit your application. Your cover letter has been kept so you can try again.");
      setConfirmOpen(false);
    } finally { setSubmitting(false); }
  };

  if (loading) return <div aria-label="Loading internship details" className="mx-auto max-w-6xl space-y-5"><Skeleton className="h-8 w-44" /><div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]"><Skeleton className="h-[600px]" /><Skeleton className="h-96" /></div></div>;
  if (!internship) return <div className="mx-auto max-w-2xl py-12"><Alert tone="error" title="Internship unavailable">{error || "This internship could not be found."}</Alert><Link className="mt-5 inline-flex items-center gap-2 font-semibold text-[var(--primary)] hover:underline" to="/student/internships"><Icon name="arrow-left" size={17} />Back to internships</Link></div>;

  const applicationsClosed = internship.status !== "open";
  const cannotApply = applicationsClosed || Boolean(existingApplication) || Boolean(success);

  return (
    <div className="app-page-enter mx-auto max-w-6xl">
      <Link className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-muted)] transition hover:text-[var(--primary)]" to="/student/internships"><Icon name="arrow-left" size={17} />Back to internships</Link>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <Card className="min-w-0 p-5 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div className="min-w-0"><p className="text-sm font-semibold text-[var(--primary)]">{internship.company_name}</p><h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{internship.title}</h1></div><StatusBadge status={internship.status} /></div>
          <dl className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            <InfoItem icon="map-pin" label="Location" value={internship.location || "Not specified"} />
            <InfoItem icon="wallet" label="Allowance" value={internship.allowance == null ? "Not specified" : `RM ${internship.allowance}`} />
            <InfoItem icon="clock" label="Duration" value={internship.duration_months == null ? "Not specified" : `${internship.duration_months} months`} />
            <InfoItem icon="users" label="Positions" value={String(internship.positions_available)} />
            <InfoItem icon="calendar" label="Closing date" value={internship.application_deadline ? formatDate(internship.application_deadline) : "Not specified"} />
            <InfoItem icon="building" label="Industry" value={internship.industry || "Not specified"} />
          </dl>
          <section className="mt-8 border-t border-[var(--border)] pt-7"><h2 className="text-xl font-bold">About the internship</h2><p className="mt-3 whitespace-pre-line text-sm leading-7 text-[var(--text-muted)] sm:text-base">{internship.description}</p></section>
          <section className="mt-8 border-t border-[var(--border)] pt-7"><h2 className="text-xl font-bold">Requirements</h2><p className="mt-3 whitespace-pre-line text-sm leading-7 text-[var(--text-muted)] sm:text-base">{internship.requirements || "No specific requirements listed."}</p></section>
        </Card>

        <Card className="p-5 lg:sticky lg:top-24">
          <h2 className="text-xl font-bold">Apply for this internship</h2><p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">Introduce yourself and explain why this opportunity interests you.</p>
          {success ? <Alert className="mt-4" tone="success">{success}</Alert> : null}
          {error ? <Alert className="mt-4" tone="error">{error}</Alert> : null}
          {existingApplication ? <Alert className="mt-4" title="Application already submitted">Current status: <span className="font-semibold">{existingApplication.status.replaceAll("_", " ")}</span>. You can track it from My applications.</Alert> : null}
          {applicationsClosed ? <Alert className="mt-4" tone="error">Applications are currently closed for this internship.</Alert> : null}
          <form className="mt-5" onSubmit={openConfirmation}><Textarea disabled={cannotApply} id="coverLetter" label="Cover letter (optional)" onChange={(event) => setCoverLetter(event.target.value)} placeholder="Tell the company why you are interested…" rows={8} value={coverLetter} /><Button className="mt-4 w-full" disabled={cannotApply} loading={submitting} size="lg" type="submit">{existingApplication || success ? "Already applied" : applicationsClosed ? "Applications closed" : "Apply now"}</Button>{cannotApply && !applicationsClosed ? <Link className="mt-3 block text-center text-sm font-semibold text-[var(--primary)] hover:underline" to="/student/applications">View my applications</Link> : null}</form>
        </Card>
      </div>
      <Modal confirmLabel="Submit application" confirmLoading={submitting} description={`Send your application to ${internship.company_name}? You won't be able to submit another application for this internship.`} onClose={() => !submitting && setConfirmOpen(false)} onConfirm={() => void handleApply()} open={confirmOpen} title="Ready to apply?" />
    </div>
  );
}

function InfoItem({ icon, label, value }: { icon: "map-pin" | "wallet" | "clock" | "users" | "calendar" | "building"; label: string; value: string }) {
  return <div className="flex min-w-0 gap-3 rounded-xl bg-[var(--surface-muted)] p-3"><Icon className="mt-0.5 shrink-0 text-[var(--primary)]" name={icon} size={18} /><div className="min-w-0"><dt className="text-xs text-[var(--text-muted)]">{label}</dt><dd className="mt-0.5 break-words text-sm font-semibold">{value}</dd></div></div>;
}

export default InternshipDetailsPage;
