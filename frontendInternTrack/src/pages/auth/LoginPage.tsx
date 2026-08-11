import { useState, type FormEvent } from "react";

import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

import ThemeToggle from "../../components/theme/ThemeToggle";
import { Alert, Button, Icon, Input } from "../../components/ui";
import { login } from "../../services/authService";
import { useAuthStore } from "../../stores/authStore";

interface LoginErrors {
  email?: string;
  password?: string;
}

function LoginPage() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionExpired] = useState(() => {
    const expired = sessionStorage.getItem("interntrack-session-expired") === "true";
    sessionStorage.removeItem("interntrack-session-expired");
    return expired;
  });

  const validate = () => {
    const nextErrors: LoginErrors = {};
    if (!email.trim()) nextErrors.email = "Enter your email address.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) nextErrors.email = "Enter a valid email address.";
    if (!password) nextErrors.password = "Enter your password.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    if (!validate()) return;
    setLoading(true);

    try {
      const response = await login({ email: email.trim().toLowerCase(), password });
      const { user, token } = response.data;
      setAuth(user, token);

      switch (user.role) {
        case "student": navigate("/student/dashboard"); break;
        case "company": navigate("/company/dashboard"); break;
        case "coordinator": navigate("/coordinator/dashboard"); break;
        case "admin": navigate("/admin/dashboard"); break;
        default: navigate("/unauthorized");
      }
    } catch (caught: unknown) {
      if (axios.isAxiosError(caught) && caught.response?.status === 401) {
        setError("The email or password is incorrect.");
      } else {
        const message = axios.isAxiosError<{ message?: string }>(caught)
          ? caught.response?.data?.message
          : undefined;
        setError(message || "Unable to sign in right now. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative grid min-h-screen lg:grid-cols-[minmax(0,1.05fr)_minmax(440px,0.95fr)]">
      <div className="absolute right-4 top-4 z-10 sm:right-6 sm:top-6"><ThemeToggle /></div>

      <section className="relative hidden overflow-hidden bg-zinc-950 px-12 py-14 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div aria-hidden="true" className="absolute -left-32 -top-32 size-96 rounded-full bg-pink-600/25 blur-3xl" />
        <Link className="relative inline-flex items-center gap-3 text-xl font-bold" to="/">
          <span className="grid size-10 place-items-center rounded-xl bg-pink-600"><Icon name="briefcase" /></span>
          InternTrack
        </Link>
        <div className="relative max-w-xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-pink-300">One place for every internship journey</p>
          <h1 className="text-4xl font-bold leading-tight xl:text-5xl">Move from opportunity to placement with confidence.</h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-zinc-300">A secure workspace for students, companies, coordinators, and administrators.</p>
        </div>
        <p className="relative text-sm text-zinc-400">InternTrack internship management system</p>
      </section>

      <section className="flex min-w-0 items-center justify-center px-4 py-20 sm:px-8 lg:px-12">
        <div className="app-page-enter w-full max-w-md">
          <Link className="mb-10 inline-flex items-center gap-2 text-xl font-bold lg:hidden" to="/">
            <span className="grid size-9 place-items-center rounded-xl bg-[var(--primary)] text-white"><Icon name="briefcase" size={18} /></span>
            InternTrack
          </Link>

          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">Welcome back</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Sign in to your account</h1>
          <p className="mt-3 text-[var(--text-muted)]">Use the email and password provided for your InternTrack role.</p>

          <div className="mt-7 space-y-3">
            {sessionExpired ? <Alert title="Your session expired">Sign in again to continue where you left off.</Alert> : null}
            {error ? <Alert tone="error">{error}</Alert> : null}
          </div>

          <form className="mt-7 space-y-5" noValidate onSubmit={handleSubmit}>
            <Input
              autoComplete="email"
              autoFocus
              error={errors.email}
              id="email"
              label="Email address"
              onChange={(event) => { setEmail(event.target.value); setErrors((current) => ({ ...current, email: undefined })); }}
              placeholder="name@example.com"
              type="email"
              value={email}
            />

            <div>
              <label className="ui-label" htmlFor="password">Password</label>
              <div className="relative">
                <input
                  aria-describedby={errors.password ? "password-description" : undefined}
                  aria-invalid={Boolean(errors.password)}
                  autoComplete="current-password"
                  className="ui-control pr-12"
                  id="password"
                  onChange={(event) => { setPassword(event.target.value); setErrors((current) => ({ ...current, password: undefined })); }}
                  type={showPassword ? "text" : "password"}
                  value={password}
                />
                <button
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="absolute right-1.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-lg text-[var(--text-muted)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
                  onClick={() => setShowPassword((visible) => !visible)}
                  type="button"
                ><Icon name={showPassword ? "eye-off" : "eye"} size={18} /></button>
              </div>
              {errors.password ? <p className="ui-error" id="password-description">{errors.password}</p> : null}
            </div>

            <Button className="w-full" loading={loading} size="lg" type="submit">
              {loading ? "Signing in…" : "Sign in"}
            </Button>
          </form>

          <p className="mt-7 text-center text-sm text-[var(--text-muted)]">
            Don&apos;t have an account?{" "}
            <Link className="font-semibold text-[var(--primary)] underline-offset-4 hover:underline" to="/register">Register</Link>
          </p>
          <p className="mt-8 rounded-xl bg-[var(--surface-muted)] px-4 py-3 text-center text-xs leading-5 text-[var(--text-muted)]">Students, companies, coordinators, and administrators use this same secure sign-in.</p>
        </div>
      </section>
    </main>
  );
}

export default LoginPage;
