import { useEffect, useMemo, useRef, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";

import ThemeToggle from "../components/theme/ThemeToggle";
import Icon, { type IconName } from "../components/ui/Icon";
import Modal from "../components/ui/Modal";
import { useAuthStore } from "../stores/authStore";
import { cn } from "../utils/cn";

export interface NavigationItem {
  label: string;
  to: string;
  icon: IconName;
  end?: boolean;
}

interface AppShellProps {
  navigation: NavigationItem[];
  roleLabel: string;
}

interface SidebarProps extends AppShellProps {
  onNavigate?: () => void;
}

const getInitials = (name?: string) =>
  (name || "InternTrack User")
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();

function Brand() {
  return (
    <div className="flex items-center gap-3 px-2">
      <span className="flex size-10 items-center justify-center rounded-xl bg-[var(--primary)] text-white shadow-sm">
        <Icon name="briefcase" size={21} />
      </span>
      <div>
        <p className="text-lg font-extrabold tracking-tight">InternTrack</p>
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.17em] text-[var(--text-muted)]">
          Career workspace
        </p>
      </div>
    </div>
  );
}

function Sidebar({ navigation, onNavigate, roleLabel }: SidebarProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-20 items-center border-b border-[var(--border)] px-5">
        <Brand />
      </div>

      <div className="px-5 pb-2 pt-6">
        <p className="px-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[var(--text-muted)]">
          {roleLabel}
        </p>
      </div>

      <nav aria-label={`${roleLabel} navigation`} className="flex-1 space-y-1 px-4 py-2">
        {navigation.map((item) => (
          <NavLink
            className={({ isActive }) =>
              cn(
                "group flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition",
                isActive
                  ? "bg-[var(--primary-soft)] text-[var(--primary-strong)] dark:text-pink-100"
                  : "text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]",
              )
            }
            end={item.end}
            key={item.to}
            onClick={onNavigate}
            to={item.to}
          >
            <Icon name={item.icon} size={19} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-[var(--border)] p-5">
        <p className="rounded-xl bg-[var(--surface-muted)] px-3 py-2.5 text-xs leading-5 text-[var(--text-muted)]">
          Keep your profile and internship activity up to date for a smoother
          placement journey.
        </p>
      </div>
    </div>
  );
}

function AppShell({ navigation, roleLabel }: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLElement>(null);
  const profileButtonRef = useRef<HTMLButtonElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const currentPage = useMemo(() => {
    const match = [...navigation]
      .sort((a, b) => b.to.length - a.to.length)
      .find((item) => location.pathname.startsWith(item.to));

    return match?.label || roleLabel;
  }, [location.pathname, navigation, roleLabel]);

  const handleLogout = () => {
    setLogoutOpen(false);
    logout();
    navigate("/login");
  };

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    const trigger = mobileTriggerRef.current;
    document.body.style.overflow = "hidden";
    const drawer = mobileDrawerRef.current;
    drawer?.querySelector<HTMLElement>("button, [href]")?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMobileOpen(false); return; }
      if (event.key !== "Tab" || !drawer) return;
      const focusable = Array.from(drawer.querySelectorAll<HTMLElement>("button:not(:disabled), [href], [tabindex]:not([tabindex='-1'])"));
      const first = focusable[0]; const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", handleKeyDown); trigger?.focus(); };
  }, [mobileOpen]);

  useEffect(() => {
    if (!profileOpen) return;
    const closeMenu = (event: Event) => {
      if (!profileMenuRef.current?.contains(event.target as Node) && !profileButtonRef.current?.contains(event.target as Node)) setProfileOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") { setProfileOpen(false); profileButtonRef.current?.focus(); } };
    document.addEventListener("pointerdown", closeMenu);
    document.addEventListener("keydown", handleKeyDown);
    return () => { document.removeEventListener("pointerdown", closeMenu); document.removeEventListener("keydown", handleKeyDown); };
  }, [profileOpen]);

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--background)] text-[var(--text)]">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-[var(--border)] bg-[var(--surface)] lg:block">
        <Sidebar navigation={navigation} roleLabel={roleLabel} />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside aria-label="Mobile navigation" aria-modal="true" className="drawer-enter relative h-full w-[min(18rem,88vw)] border-r border-[var(--border)] bg-[var(--surface)] shadow-2xl" id="mobile-navigation" ref={mobileDrawerRef} role="dialog">
            <button
              aria-label="Close navigation"
              className="absolute right-3 top-5 z-10 flex size-10 items-center justify-center rounded-xl text-[var(--text-muted)] hover:bg-[var(--surface-muted)]"
              onClick={() => setMobileOpen(false)}
              type="button"
            >
              <Icon name="x" />
            </button>
            <Sidebar
              navigation={navigation}
              onNavigate={() => setMobileOpen(false)}
              roleLabel={roleLabel}
            />
          </aside>
        </div>
      )}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 flex h-18 items-center justify-between border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--background)_92%,transparent)] px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label="Open navigation"
              className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] lg:hidden"
              onClick={() => setMobileOpen(true)}
              ref={mobileTriggerRef}
              type="button"
            >
              <Icon name="menu" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[var(--text-muted)]">
                {roleLabel}
              </p>
              <p className="truncate text-sm font-bold sm:text-base">{currentPage}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />

            <div className="relative">
              <button
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                className="flex min-h-11 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 pr-2 text-left transition hover:border-[var(--border-strong)]"
                onClick={() => setProfileOpen((open) => !open)}
                onKeyDown={(event) => { if (event.key === "ArrowDown") { event.preventDefault(); setProfileOpen(true); window.setTimeout(() => profileMenuRef.current?.querySelector<HTMLElement>("[role='menuitem']")?.focus(), 0); } }}
                ref={profileButtonRef}
                type="button"
              >
                <span className="flex size-8 items-center justify-center rounded-lg bg-[var(--primary-soft)] text-xs font-extrabold text-[var(--primary-strong)] dark:text-pink-100">
                  {getInitials(user?.name)}
                </span>
                <span className="hidden max-w-36 sm:block">
                  <span className="block truncate text-xs font-bold">{user?.name}</span>
                  <span className="block truncate text-[0.68rem] capitalize text-[var(--text-muted)]">
                    {user?.role}
                  </span>
                </span>
                <Icon className="text-[var(--text-muted)]" name="chevron-down" size={15} />
              </button>

              {profileOpen && (
                <div
                  className="ui-card absolute right-0 mt-2 w-64 p-2 shadow-[var(--shadow-md)]"
                  ref={profileMenuRef}
                  role="menu"
                >
                  <div className="border-b border-[var(--border)] px-3 py-2.5">
                    <p className="truncate text-sm font-bold">{user?.name}</p>
                    <p className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
                      {user?.email}
                    </p>
                  </div>
                  <button
                    className="mt-1 flex min-h-10 w-full items-center gap-2 rounded-lg px-3 text-sm font-semibold text-[var(--danger)] hover:bg-[var(--danger-soft)]"
                    onClick={() => {
                      setProfileOpen(false);
                      setLogoutOpen(true);
                    }}
                    role="menuitem"
                    type="button"
                  >
                    <Icon name="log-out" size={17} />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="min-w-0 px-4 py-6 sm:px-6 sm:py-8 lg:px-8" id="main-content" tabIndex={-1}>
          <div className="app-page-enter mx-auto w-full max-w-[96rem]">
            <Outlet />
          </div>
        </main>
      </div>

      <Modal
        confirmLabel="Sign out"
        confirmVariant="danger"
        description="You will need to sign in again to continue managing your InternTrack workspace."
        onClose={() => setLogoutOpen(false)}
        onConfirm={handleLogout}
        open={logoutOpen}
        title="Sign out of InternTrack?"
      />
    </div>
  );
}

export default AppShell;
