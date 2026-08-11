import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import axios from "axios";

import { Alert, Button, Card, Input, PageHeader, Skeleton, Textarea } from "../../components/ui";
import { getStudentProfile, updateStudentProfile } from "../../services/studentService";

interface ProfileForm { name: string; email: string; student_no: string; programme: string; faculty: string; phone: string; skills: string; resume_url: string }
type EditableField = "name" | "programme" | "faculty";
const emptyForm: ProfileForm = { name: "", email: "", student_no: "", programme: "", faculty: "", phone: "", skills: "", resume_url: "" };

function StudentProfilePage() {
  const [formData, setFormData] = useState<ProfileForm>(emptyForm);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<EditableField, string>>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    getStudentProfile().then((response) => { const profile = response.data; setFormData({ name: profile.name || "", email: profile.email || "", student_no: profile.student_no || "", programme: profile.programme || "", faculty: profile.faculty || "", phone: profile.phone || "", skills: profile.skills || "", resume_url: profile.resume_url || "" }); }).catch(() => setError("We couldn't load your profile." )).finally(() => setLoading(false));
  }, []);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    if (["name", "programme", "faculty"].includes(name)) setFieldErrors((current) => ({ ...current, [name]: undefined }));
    setMessage("");
  };

  const validate = () => {
    const next: Partial<Record<EditableField, string>> = {};
    if (!formData.name.trim()) next.name = "Enter your full name.";
    if (!formData.programme.trim()) next.programme = "Enter your programme.";
    if (!formData.faculty.trim()) next.faculty = "Enter your faculty.";
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault(); setError(""); setMessage("");
    if (!validate()) return;
    setSaving(true);
    try {
      await updateStudentProfile({ name: formData.name.trim(), programme: formData.programme.trim(), faculty: formData.faculty.trim(), phone: formData.phone, skills: formData.skills, resume_url: formData.resume_url });
      setMessage("Profile updated successfully.");
    } catch (caught) { setError(axios.isAxiosError(caught) ? caught.response?.data?.message || "We couldn't update your profile. Your changes have been kept." : "We couldn't update your profile. Your changes have been kept."); }
    finally { setSaving(false); }
  };

  if (loading) return <div aria-label="Loading profile" className="mx-auto max-w-4xl space-y-6"><Skeleton className="h-24" /><Skeleton className="h-52" /><Skeleton className="h-[520px]" /></div>;

  return (
    <div className="app-page-enter mx-auto max-w-4xl">
      <PageHeader eyebrow="Account details" title="My profile" description="Keep your student and internship information accurate and up to date." />
      {error ? <Alert className="mb-5" tone="error">{error}</Alert> : null}
      {message ? <Alert className="mb-5" tone="success">{message}</Alert> : null}

      <form className="space-y-6" noValidate onSubmit={handleSubmit}>
        <Card className="p-5 sm:p-6"><div className="mb-5"><h2 className="text-lg font-bold">Account identity</h2><p className="mt-1 text-sm text-[var(--text-muted)]">These details identify your account and cannot be edited here.</p></div><div className="grid gap-5 sm:grid-cols-2"><Input disabled id="profile-email" label="Email address" name="email" type="email" value={formData.email} /><Input disabled id="student-number" label="Student number" name="student_no" value={formData.student_no} /></div></Card>

        <Card className="p-5 sm:p-6"><div className="mb-5"><h2 className="text-lg font-bold">Personal and academic information</h2><p className="mt-1 text-sm text-[var(--text-muted)]">Fields marked with an asterisk are required.</p></div><div className="grid gap-5 sm:grid-cols-2"><Input error={fieldErrors.name} id="profile-name" label="Full name *" name="name" onChange={handleChange} value={formData.name} /><Input id="profile-phone" label="Phone number" name="phone" onChange={handleChange} placeholder="e.g. 0123456789" type="tel" value={formData.phone} /><Input error={fieldErrors.programme} id="profile-programme" label="Programme *" name="programme" onChange={handleChange} value={formData.programme} /><Input error={fieldErrors.faculty} id="profile-faculty" label="Faculty *" name="faculty" onChange={handleChange} value={formData.faculty} /></div></Card>

        <Card className="p-5 sm:p-6"><div className="mb-5"><h2 className="text-lg font-bold">Internship profile</h2><p className="mt-1 text-sm text-[var(--text-muted)]">Share relevant skills and a link to your current resume.</p></div><div className="space-y-5"><Textarea hint="Separate skills with commas or add a short summary." id="profile-skills" label="Skills" name="skills" onChange={handleChange} placeholder="React, TypeScript, project management…" rows={5} value={formData.skills} /><Input hint="Add a public link that companies can access." id="profile-resume" label="Resume URL" name="resume_url" onChange={handleChange} placeholder="https://example.com/resume" type="url" value={formData.resume_url} /></div></Card>

        <div className="sticky bottom-4 z-10 flex justify-end rounded-2xl border border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_92%,transparent)] p-3 shadow-[var(--shadow-md)] backdrop-blur"><Button className="w-full sm:w-auto" loading={saving} size="lg" type="submit">{saving ? "Saving changes…" : "Save changes"}</Button></div>
      </form>
    </div>
  );
}

export default StudentProfilePage;
