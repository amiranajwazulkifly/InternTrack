import type { SVGProps } from "react";

export type IconName =
  | "award"
  | "alert-circle"
  | "arrow-left"
  | "briefcase"
  | "building"
  | "chevron-down"
  | "check-circle"
  | "clipboard"
  | "dashboard"
  | "file"
  | "filter"
  | "graduation"
  | "log-out"
  | "menu"
  | "map-pin"
  | "moon"
  | "plus"
  | "search"
  | "sun"
  | "eye"
  | "eye-off"
  | "calendar"
  | "clock"
  | "user"
  | "users"
  | "wallet"
  | "x";

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

const paths: Record<IconName, React.ReactNode> = {
  "alert-circle": <><circle cx="12" cy="12" r="9" /><path d="M12 8v5m0 3h.01" /></>,
  "arrow-left": <path d="m15 18-6-6 6-6M9 12h12" />,
  award: <path d="m12 15 3.5 2 1-4 3-2.8-4-1L14 5.5 12 2l-2 3.5-1.5 3.7-4 1 3 2.8 1 4zM9 16l-1 6 4-2 4 2-1-6" />,
  briefcase: <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2m-7 5h8m-13-1h18m-17-4h16a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a1 1 0 0 1 1-1Z" />,
  building: <path d="M4 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17m0-12h3a1 1 0 0 1 1 1v11M8 7h4M8 11h4M8 15h4M7 21h14" />,
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  "check-circle": <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>,
  clipboard: <path d="M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M9 3h6v4H9zM8 12h8M8 16h6" />,
  dashboard: <path d="M4 13h6V3H4zm10 8h6V11h-6zM4 21h6v-4H4zM14 7h6V3h-6z" />,
  file: <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h6" />,
  filter: <path d="M4 5h16M7 12h10m-7 7h4" />,
  graduation: <path d="m2 10 10-5 10 5-10 5zm4 2v5c3 2.5 9 2.5 12 0v-5m4-2v6" />,
  "log-out": <path d="M10 17l5-5-5-5m5 5H3m10-9h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  "map-pin": <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  moon: <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 9 9 0 1 0 20.5 14.5Z" />,
  plus: <path d="M12 5v14M5 12h14" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  sun: <path d="M12 4V2m0 20v-2M4 12H2m20 0h-2m-2.34-5.66 1.42-1.42M4.92 19.08l1.42-1.42m0-11.32L4.92 4.92m14.16 14.16-1.42-1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />,
  eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" /><circle cx="12" cy="12" r="2.5" /></>,
  "eye-off": <><path d="m3 3 18 18M10.6 6.2A11 11 0 0 1 12 6c6.5 0 10 6 10 6a18 18 0 0 1-2.2 2.9M6.2 6.2C3.5 8 2 12 2 12s3.5 6 10 6a10 10 0 0 0 4.1-.8M9.9 9.9a3 3 0 0 0 4.2 4.2" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  user: <path d="M20 21a8 8 0 0 0-16 0m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />,
  users: <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m7-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm13 10v-2a4 4 0 0 0-3-3.87m-2-12a4 4 0 0 1 0 7.75" />,
  wallet: <><path d="M4 6h14a2 2 0 0 1 2 2v11H5a2 2 0 0 1-2-2V6a3 3 0 0 1 3-3h11" /><path d="M16 11h5v5h-5a2.5 2.5 0 0 1 0-5Z" /></>,
  x: <path d="M18 6 6 18M6 6l12 12" />,
};

function Icon({ name, size = 20, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

export default Icon;
