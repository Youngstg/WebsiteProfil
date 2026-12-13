import type { ReactNode, SVGProps } from "react";

export type PixelIconName =
  | "arrow-right"
  | "arrow-left"
  | "arrow-down"
  | "arrow-up"
  | "arrow-up-right"
  | "mail"
  | "download"
  | "external"
  | "search"
  | "filter"
  | "star"
  | "trophy"
  | "certificate"
  | "map-pin"
  | "calendar"
  | "chevron-right"
  | "close"
  | "menu"
  | "play"
  | "lock"
  | "check"
  | "spark"
  | "gamepad"
  | "code"
  | "linkedin"
  | "github"
  | "monitor"
  | "swipe"
  | "grid";

const icons: Record<PixelIconName, ReactNode> = {
  "arrow-right": (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  "arrow-left": (
    <>
      <path d="M20 12H5" />
      <path d="m11 6-6 6 6 6" />
    </>
  ),
  "arrow-down": (
    <>
      <path d="M12 4v15" />
      <path d="m6 13 6 6 6-6" />
    </>
  ),
  "arrow-up": (
    <>
      <path d="M12 20V5" />
      <path d="m6 11 6-6 6 6" />
    </>
  ),
  "arrow-up-right": (
    <>
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </>
  ),
  mail: (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v11" />
      <path d="m8 11 4 4 4-4" />
      <path d="M4 19h16" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6" />
      <path d="M20 4 11 13" />
      <path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  filter: (
    <>
      <path d="M4 6h16" />
      <path d="M7 12h10" />
      <path d="M10 18h4" />
    </>
  ),
  star: (
    <path d="m12 3.6 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.8l5.9-.9z" />
  ),
  trophy: (
    <>
      <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
      <path d="M8 5H5v2a3 3 0 0 0 3 3" />
      <path d="M16 5h3v2a3 3 0 0 1-3 3" />
      <path d="M12 13v4" />
      <path d="M9 20h6" />
      <path d="M10 17h4" />
    </>
  ),
  certificate: (
    <>
      <path d="M4 4h16v11H4z" />
      <path d="M7 8h7" />
      <path d="M7 11h5" />
      <path d="M9 15v5l3-2 3 2v-5" />
    </>
  ),
  "map-pin": (
    <>
      <path d="M12 21s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.8-6 10-6 10z" />
      <circle cx="12" cy="11" r="2.2" />
    </>
  ),
  calendar: (
    <>
      <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      <path d="M8 3v4M16 3v4M4 10h16" />
      <path d="M8 14h2M12 14h2M16 14h1M8 17h2M12 17h2" />
    </>
  ),
  "chevron-right": <path d="m9 6 6 6-6 6" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  play: <path d="M8 5v14l11-7z" />,
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="2.5" />
      <path d="M9 11V8a3 3 0 0 1 6 0v3" />
      <path d="M12 14.5v2.5" />
    </>
  ),
  check: <path d="m5 13 4 4 10-10" />,
  spark: (
    <>
      <path d="M12 3v5M12 16v5M3 12h5M16 12h5" />
      <path d="m6 6 2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
    </>
  ),
  gamepad: (
    <>
      <path d="M7 8h10a4 4 0 0 1 3.9 4.9l-.8 3.2a2 2 0 0 1-3.4.9L14.5 14h-5l-2.2 3a2 2 0 0 1-3.4-.9l-.8-3.2A4 4 0 0 1 7 8z" />
      <path d="M8 11v3M6.5 12.5h3" />
      <circle cx="16" cy="12" r="1" />
    </>
  ),
  code: (
    <>
      <path d="m8 8-4 4 4 4" />
      <path d="m16 8 4 4-4 4" />
      <path d="m13 5-2 14" />
    </>
  ),
  linkedin: (
    <>
      <rect x="4" y="9" width="4" height="11" rx="0.6" />
      <path d="M4 5h4v2H4z" />
      <path d="M10 20V9h4v1.5a4 4 0 0 1 7 2.5v7h-4v-6a1.7 1.7 0 0 0-3.4 0v6z" />
    </>
  ),
  github: (
    <path d="M9 19c-4 1.4-4-2.2-6-2.8M15 21v-3.4c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.7 4.7 0 0 0-1.3-3.3 4.3 4.3 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C6.6 2.7 5.6 3 5.6 3a4.3 4.3 0 0 0-.1 3.3A4.7 4.7 0 0 0 4.2 9.6c0 4.6 2.7 5.7 5.5 6-.5.5-.5 1-.5 2V21" />
  ),
  monitor: (
    <>
      <path d="M3 5h18v11H3z" />
      <path d="M10 20h4M12 16v4" />
    </>
  ),
  swipe: (
    <>
      <path d="M3 12h13" />
      <path d="m13 8 4 4-4 4" />
      <path d="M6 9v6" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="6" height="6" rx="1.5" />
      <rect x="14" y="4" width="6" height="6" rx="1.5" />
      <rect x="4" y="14" width="6" height="6" rx="1.5" />
      <rect x="14" y="14" width="6" height="6" rx="1.5" />
    </>
  ),
};

export function PixelIcon({
  name,
  className,
  ...props
}: { name: PixelIconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...props}
    >
      {icons[name]}
    </svg>
  );
}
