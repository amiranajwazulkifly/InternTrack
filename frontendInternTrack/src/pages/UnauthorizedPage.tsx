import { Link } from "react-router-dom";
import ThemeToggle from "../components/theme/ThemeToggle";
import { Icon } from "../components/ui";

function UnauthorizedPage() {
  return <main className="relative flex min-h-screen items-center justify-center px-4 py-16"><div className="absolute right-4 top-4 sm:right-6 sm:top-6"><ThemeToggle /></div><section className="app-page-enter w-full max-w-lg text-center"><span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[var(--danger-soft)] text-[var(--danger)]"><Icon name="alert-circle" size={26}/></span><p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-[var(--primary)]">Error 403</p><h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Access not permitted</h1><p className="mx-auto mt-4 max-w-md leading-7 text-[var(--text-muted)]">Your account does not have permission to view this page. Return to sign in with an authorized account.</p><Link className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--primary)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--primary-strong)]" to="/login"><Icon name="arrow-left" size={17}/>Return to login</Link></section></main>;
}
export default UnauthorizedPage;
