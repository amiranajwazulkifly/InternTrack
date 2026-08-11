import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";

import StatusBadge from "../../components/common/StatusBadge";
import { Alert, Button, Card, Icon, Input, Modal, PageHeader, Skeleton, Textarea } from "../../components/ui";
import { getCoordinatorStudent, updateCoordinatorStudent } from "../../services/coordinatorService";
import type { CoordinatorStudentUpdate } from "../../types/coordinator";
import { getApiErrorMessage } from "../../utils/apiError";

type RequiredField = "name" | "student_no" | "programme" | "faculty";
const emptyForm: CoordinatorStudentUpdate = { name: "", student_no: "", programme: "", faculty: "", phone: "", skills: "", resume_url: "" };

function CoordinatorStudentDetailsPage() {
  const { studentId } = useParams();
  const id = Number(studentId);
  const validId = Number.isInteger(id) && id > 0;
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(validId);
  const [saving, setSaving] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<RequiredField | "resume_url", string>>>({});
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!validId) return;
    let active = true;
    getCoordinatorStudent(id)
      .then(({ data }) => { if (active) { setForm({ name: data.name, student_no: data.student_no, programme: data.programme, faculty: data.faculty, phone: data.phone || "", skills: data.skills || "", resume_url: data.resume_url || "" }); setEmail(data.email); setStatus(data.status); } })
      .catch((caught) => { if (active) setError(getApiErrorMessage(caught, "We couldn't load this student record.")); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id, reloadKey, validId]);

  const retry = () => { setLoading(true); setError(""); setReloadKey((key) => key + 1); };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: undefined }));
    setMessage("");
  };

  const validate = () => {
    const next: typeof fieldErrors = {};
    (["name", "student_no", "programme", "faculty"] as RequiredField[]).forEach((field) => { if (!form[field].trim()) next[field] = "This field is required."; });
    if (form.name.trim() && form.name.trim().length < 2) next.name = "Enter at least 2 characters.";
    if (form.resume_url && !/^https?:\/\//i.test(form.resume_url)) next.resume_url = "Enter a full URL beginning with http:// or https://.";
    setFieldErrors(next); return Object.keys(next).length === 0;
  };

  const requestSave = (event: FormEvent) => { event.preventDefault(); setError(""); setMessage(""); if (validate()) setConfirmOpen(true); };
  const save = async () => {
    if (saving) return;
    setSaving(true); setError("");
    try {
      const response = await updateCoordinatorStudent(id, {
        name: form.name.trim(), student_no: form.student_no.trim(), programme: form.programme.trim(), faculty: form.faculty.trim(), phone: form.phone?.trim(), skills: form.skills?.trim(), resume_url: form.resume_url?.trim(),
      });
      setForm({ name: response.data.name, student_no: response.data.student_no, programme: response.data.programme, faculty: response.data.faculty, phone: response.data.phone || "", skills: response.data.skills || "", resume_url: response.data.resume_url || "" });
      setConfirmOpen(false); setMessage("Student information updated successfully.");
    } catch (caught) { setConfirmOpen(false); setError(getApiErrorMessage(caught, "We couldn't update this student. Your changes have been kept.", "That student ID is already assigned to another student.")); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="mx-auto max-w-4xl space-y-5" aria-label="Loading student record"><Skeleton className="h-24" /><Skeleton className="h-48" /><Skeleton className="h-[520px]" /></div>;

  return (
    <div className="app-page-enter mx-auto max-w-4xl">
      <PageHeader eyebrow="Student management" title={form.name || "Student record"} description="Update approved student profile fields. Account role, password, email, and activation remain protected." actions={<Button onClick={() => navigate("/coordinator/students")} variant="outline"><Icon name="arrow-left" size={17} />Back to students</Button>} />
      {!validId ? <Alert className="mb-5" tone="error">This student link is invalid.</Alert> : null}
      {error ? <Alert className="mb-5" tone="error">{error}{!form.name ? <div className="mt-3"><Button onClick={retry} size="sm" variant="outline">Retry</Button></div> : null}</Alert> : null}
      {message ? <Alert className="mb-5" tone="success">{message}</Alert> : null}
      {!form.name && error ? null : <form className="space-y-6" noValidate onSubmit={requestSave}>
        <Card className="p-5 sm:p-6"><div className="mb-5 flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-lg font-bold">Protected account details</h2><p className="mt-1 text-sm text-[var(--text-muted)]">These values are read-only for coordinators.</p></div>{status ? <StatusBadge status={status} /> : null}</div><div className="grid gap-5 sm:grid-cols-2"><Input disabled id="coordinator-student-email" label="Email address" value={email} /><Input disabled id="coordinator-student-role" label="Account role" value="Student" /></div></Card>
        <Card className="p-5 sm:p-6"><div className="mb-5"><h2 className="text-lg font-bold">Personal and academic information</h2><p className="mt-1 text-sm text-[var(--text-muted)]">Fields marked with an asterisk are required.</p></div><div className="grid gap-5 sm:grid-cols-2"><Input error={fieldErrors.name} id="coordinator-student-name" label="Full name *" name="name" onChange={handleChange} value={form.name} /><Input error={fieldErrors.student_no} id="coordinator-student-number" label="Student ID *" name="student_no" onChange={handleChange} value={form.student_no} /><Input error={fieldErrors.programme} id="coordinator-student-programme" label="Programme *" name="programme" onChange={handleChange} value={form.programme} /><Input error={fieldErrors.faculty} id="coordinator-student-faculty" label="Faculty *" name="faculty" onChange={handleChange} value={form.faculty} /><Input id="coordinator-student-phone" label="Phone number" maxLength={30} name="phone" onChange={handleChange} type="tel" value={form.phone} /></div></Card>
        <Card className="p-5 sm:p-6"><div className="mb-5"><h2 className="text-lg font-bold">Internship profile</h2><p className="mt-1 text-sm text-[var(--text-muted)]">Maintain the student's skills summary and public resume link.</p></div><div className="space-y-5"><Textarea id="coordinator-student-skills" label="Skills" name="skills" onChange={handleChange} rows={5} value={form.skills} /><Input error={fieldErrors.resume_url} id="coordinator-student-resume" label="Resume URL" name="resume_url" onChange={handleChange} placeholder="https://example.com/resume" type="url" value={form.resume_url} /></div></Card>
        <div className="sticky bottom-4 z-10 flex justify-end rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_92%,transparent)] p-3 shadow-[var(--shadow-md)] backdrop-blur"><Button className="w-full sm:w-auto" disabled={saving} size="lg" type="submit">Update student</Button></div>
      </form>}
      <Modal confirmLabel="Save changes" confirmLoading={saving} description={`Save the changes to ${form.name}'s student record?`} onClose={() => !saving && setConfirmOpen(false)} onConfirm={() => void save()} open={confirmOpen} title="Confirm student update" />
    </div>
  );
}

export default CoordinatorStudentDetailsPage;
