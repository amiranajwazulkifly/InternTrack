import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import ThemeToggle from "../../components/theme/ThemeToggle";
import { Alert, Button, Icon, Input } from "../../components/ui";
import { registerCompany, registerStudent } from "../../services/authService";
import { getApiErrorMessage } from "../../utils/apiError";

type AccountType = "student" | "company";
const initialForm = { name: "", email: "", password: "", student_no: "", programme: "", faculty: "", company_name: "", industry: "" };

function RegisterPage() {
  const navigate = useNavigate();
  const [accountType, setAccountType] = useState<AccountType>("student");
  const [form, setForm] = useState(initialForm);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof typeof initialForm, string>>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const updateField = (field: keyof typeof form, value: string) => { setForm((current) => ({ ...current, [field]: value })); setFieldErrors((current) => ({ ...current, [field]: undefined })); };
  const validate = () => {
    const next: typeof fieldErrors = {};
    if (!form.name.trim()) next.name = "Enter your full name.";
    if (!form.email.trim()) next.email = "Enter your email address.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (form.password.length < 8) next.password = "Use at least 8 characters.";
    if (accountType === "student") {
      if (!form.student_no.trim()) next.student_no = "Enter your student number.";
      if (!form.programme.trim()) next.programme = "Enter your programme.";
      if (!form.faculty.trim()) next.faculty = "Enter your faculty.";
    } else if (!form.company_name.trim()) next.company_name = "Enter the company name.";
    setFieldErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault(); setError(""); if (!validate()) return; setLoading(true);
    try {
      if (accountType === "student") await registerStudent({ name: form.name.trim(), email: form.email.trim().toLowerCase(), password: form.password, student_no: form.student_no.trim(), programme: form.programme.trim(), faculty: form.faculty.trim() });
      else await registerCompany({ name: form.name.trim(), email: form.email.trim().toLowerCase(), password: form.password, company_name: form.company_name.trim(), industry: form.industry.trim() || undefined });
      navigate("/login", { replace: true });
    } catch (caught) { setError(getApiErrorMessage(caught, "We couldn't create your account. Please try again.", "An account already exists with this email or identifier.")); }
    finally { setLoading(false); }
  };

  return <main className="relative grid min-h-screen lg:grid-cols-[minmax(0,0.8fr)_minmax(520px,1.2fr)]"><div className="fixed right-4 top-4 z-20 sm:right-6 sm:top-6"><ThemeToggle /></div><section className="hidden bg-zinc-950 px-12 py-14 text-white lg:flex lg:flex-col lg:justify-between xl:px-20"><Link className="inline-flex items-center gap-3 text-xl font-bold" to="/"><span className="grid size-10 place-items-center rounded-xl bg-pink-600"><Icon name="briefcase" /></span>InternTrack</Link><div><p className="text-sm font-semibold uppercase tracking-[0.2em] text-pink-300">Join InternTrack</p><h1 className="mt-5 max-w-lg text-4xl font-bold leading-tight">Build a clearer path from application to placement.</h1><p className="mt-5 max-w-md leading-7 text-zinc-300">Create a supported student or company account using accurate academic or organization details.</p></div><p className="text-sm text-zinc-400">Secure internship management for every role</p></section><section className="flex min-w-0 justify-center px-4 py-20 sm:px-8 lg:px-12"><div className="app-page-enter w-full max-w-2xl"><Link className="mb-8 inline-flex items-center gap-2 text-xl font-bold lg:hidden" to="/"><span className="grid size-9 place-items-center rounded-xl bg-[var(--primary)] text-white"><Icon name="briefcase" size={18}/></span>InternTrack</Link><p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">Create an account</p><h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Get started with InternTrack</h1><p className="mt-3 text-[var(--text-muted)]">Registration is currently available for students and companies.</p>{error?<Alert className="mt-6" tone="error">{error} Your entered information has been kept.</Alert>:null}
      <form className="mt-7 space-y-6" noValidate onSubmit={handleSubmit}><fieldset><legend className="ui-label">Account type</legend><div className="grid grid-cols-2 gap-3">{(["student","company"]as const).map((type)=><label className={`account-type-option flex min-h-12 cursor-pointer items-center justify-center rounded-xl border px-4 text-sm font-semibold capitalize transition ${accountType===type?"border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary-strong)]":"border-[var(--border-strong)] bg-[var(--surface)] hover:border-[var(--primary)]"}`} key={type}><input checked={accountType===type} className="sr-only" name="account-type" onChange={()=>{setAccountType(type);setFieldErrors({});setError("");}} type="radio" value={type}/>{type}</label>)}</div></fieldset><div className="grid gap-5 sm:grid-cols-2"><Input autoComplete="name" error={fieldErrors.name} id="register-name" label={accountType==="student"?"Full name *":"Contact name *"} onChange={event=>updateField("name",event.target.value)} value={form.name}/><Input autoComplete="email" error={fieldErrors.email} id="register-email" label="Email address *" onChange={event=>updateField("email",event.target.value)} type="email" value={form.email}/></div><div><label className="ui-label" htmlFor="register-password">Password *</label><div className="relative"><input aria-describedby={fieldErrors.password?"register-password-error":"register-password-hint"} aria-invalid={Boolean(fieldErrors.password)} autoComplete="new-password" className="ui-control pr-12" id="register-password" onChange={event=>updateField("password",event.target.value)} type={showPassword?"text":"password"} value={form.password}/><button aria-label={showPassword?"Hide password":"Show password"} aria-pressed={showPassword} className="absolute right-1.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--surface-muted)]" onClick={()=>setShowPassword(value=>!value)} type="button"><Icon name={showPassword?"eye-off":"eye"} size={18}/></button></div><p className={fieldErrors.password?"ui-error":"ui-caption mt-1.5"} id={fieldErrors.password?"register-password-error":"register-password-hint"}>{fieldErrors.password||"Use at least 8 characters."}</p></div>
        {accountType==="student"?<div className="grid gap-5 sm:grid-cols-2"><Input error={fieldErrors.student_no} id="student-number" label="Student number *" onChange={event=>updateField("student_no",event.target.value)} value={form.student_no}/><Input error={fieldErrors.programme} id="student-programme" label="Programme *" onChange={event=>updateField("programme",event.target.value)} value={form.programme}/><div className="sm:col-span-2"><Input error={fieldErrors.faculty} id="student-faculty" label="Faculty *" onChange={event=>updateField("faculty",event.target.value)} value={form.faculty}/></div></div>:<div className="space-y-5"><Input error={fieldErrors.company_name} id="register-company-name" label="Company name *" onChange={event=>updateField("company_name",event.target.value)} value={form.company_name}/><Input id="register-industry" label="Industry (optional)" onChange={event=>updateField("industry",event.target.value)} value={form.industry}/><Alert>Company accounts require administrator approval before sign-in.</Alert></div>}<Button className="w-full" loading={loading} size="lg" type="submit">{loading?"Creating account…":"Create account"}</Button></form><p className="mt-7 text-center text-sm text-[var(--text-muted)]">Already registered? <Link className="font-semibold text-[var(--primary)] hover:underline" to="/login">Sign in</Link></p></div></section></main>;
}
export default RegisterPage;
