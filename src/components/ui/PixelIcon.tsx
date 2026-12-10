import type { SVGProps } from "react";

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

const paths: Record<PixelIconName, string[]> = {
  "arrow-right": ["M4 11h12v2H4z", "M12 7h2v10h-2z", "M14 9h2v2h-2z", "M16 11h2v2h-2z", "M14 13h2v2h-2z"],
  "arrow-left": ["M8 11h12v2H8z", "M10 7h2v10h-2z", "M8 9h2v2H8z", "M6 11h2v2H6z", "M8 13h2v2H8z"],
  "arrow-down": ["M11 4h2v12h-2z", "M7 12h10v2H7z", "M9 14h2v2H9z", "M11 16h2v2h-2z", "M13 14h2v2h-2z"],
  "arrow-up": ["M11 8h2v12h-2z", "M7 10h10v2H7z", "M9 8h2v2H9z", "M11 6h2v2h-2z", "M13 8h2v2h-2z"],
  "arrow-up-right": ["M7 16h2v2H7z", "M9 14h2v2H9z", "M11 12h2v2h-2z", "M13 10h2v2h-2z", "M15 8h2v2h-2z", "M8 7h9v2H8z", "M15 7h2v8h-2z"],
  mail: ["M3 6h18v12H3z", "M3 6l9 7 9-7", "M3 16l6-5", "M21 16l-6-5"],
  download: ["M11 3h2v11h-2z", "M7 10h10v2H7z", "M9 12h2v2H9z", "M13 12h2v2h-2z", "M5 18h14v2H5z"],
  external: ["M13 4h7v7h-2V7.5l-6.5 6.5-1.5-1.5L16.5 6H13z", "M5 6h6v2H7v9h9v-4h2v6H5z"],
  search: ["M5 5h9v2H5z", "M5 5h2v9H5z", "M12 5h2v2h-2z", "M12 12h2v2h-2z", "M9 12h3v2H9z", "M14 14h2v2h-2z", "M16 16h5v2h-5z"],
  filter: ["M4 5h16v2H4z", "M7 9h10v2H7z", "M10 13h4v2h-4z", "M11 17h2v2h-2z"],
  star: ["M11 3h2v4h-2z", "M9 7h6v2H9z", "M7 9h10v2H7z", "M5 11h14v2H5z", "M7 13h4v2H7z", "M13 13h4v2h-4z", "M9 15h2v3H9z", "M13 15h2v3h-2z"],
  trophy: ["M7 3h10v3H7z", "M5 6h4v4H5z", "M15 6h4v4h-4z", "M10 6h4v7h-4z", "M8 10h3v3H8z", "M13 10h3v3h-3z", "M10 13h4v3h-4z", "M8 16h8v2H8z", "M10 18h4v2h-4z"],
  certificate: ["M4 4h16v12H4z", "M7 8h7v2H7z", "M7 12h5v2H7z", "M9 16h2v5H9z", "M13 16h2v5h-2z", "M11 18h2v3h-2z"],
  "map-pin": ["M10 3h4v2h-4z", "M8 5h8v2H8z", "M7 7h10v4H7z", "M9 11h6v3H9z", "M11 14h2v4h-2z", "M13 16h2v2h-2z"],
  calendar: ["M5 5h14v16H5z", "M5 5h2v3H5z", "M17 5h2v3h-2z", "M9 3h2v4H9z", "M13 3h2v4h-2z", "M7 10h10v2H7z", "M8 14h2v2H8z", "M12 14h2v2h-2z"],
  "chevron-right": ["M9 6h2v2H9z", "M11 8h2v2h-2z", "M13 10h2v2h-2z", "M11 12h2v2h-2z", "M9 14h2v2H9z"],
  close: ["M6 6h2v2H6z", "M8 8h2v2H8z", "M10 10h4v4H10z", "M14 12h2v2h-2z", "M16 14h2v2h-2z", "M16 6h2v2h-2z", "M14 8h2v2h-2z", "M8 14h2v2H8z", "M6 16h2v2H6z"],
  menu: ["M4 6h16v2H4z", "M4 11h16v2H4z", "M4 16h16v2H4z"],
  play: ["M8 5h3v14H8z", "M11 8h3v8h-3z", "M14 10h4v4h-4z"],
  lock: ["M8 10h8v10H8z", "M9 5h6v2H9z", "M7 7h2v5H7z", "M15 7h2v5h-2z", "M11 14h2v3h-2z"],
  check: ["M5 12h2v2H5z", "M7 14h2v2H7z", "M9 12h2v2H9z", "M11 10h2v2h-2z", "M13 8h2v2h-2z", "M15 6h2v2h-2z"],
  spark: ["M11 2h2v6h-2z", "M11 16h2v6h-2z", "M2 11h6v2H2z", "M16 11h6v2h-6z", "M5 5h2v2H5z", "M17 5h2v2h-2z", "M5 17h2v2H5z", "M17 17h2v2h-2z"],
  gamepad: ["M4 8h16v3H4z", "M6 11h12v6H6z", "M8 13h2v3H8z", "M7 14h4v2H7z", "M15 14h2v2h-2z", "M17 13h2v2h-2z"],
  code: ["M9 5h2v2H9z", "M7 7h2v2H7z", "M5 9h2v6H5z", "M7 15h2v2H7z", "M9 17h2v2H9z", "M15 5h2v2h-2z", "M17 7h2v2h-2z", "M19 9h2v6h-2z", "M17 15h2v2h-2z", "M15 17h2v2h-2z", "M12 10h2v4h-2z"],
  linkedin: ["M5 4h3v3H5z", "M5 9h3v11H5z", "M10 9h3v2h2v-2h3v11h-3v-6h-2v6h-3z"],
  github: ["M6 4h10v2H6z", "M4 6h2v8H4z", "M18 6h2v8h-2z", "M6 14h3v2H6z", "M15 14h3v2h-3z", "M9 16h2v2H9z", "M13 16h2v2h-2z", "M10 18h4v2h-4z", "M7 4h2v2H7z", "M15 4h2v2h-2z"],
  monitor: ["M4 5h16v12H4z", "M7 8h10v6H7z", "M9 19h6v2H9z", "M8 17h8v2H8z"],
  grid: ["M5 5h6v6H5z", "M13 5h6v6h-6z", "M5 13h6v6H5z", "M13 13h6v6h-6z"],
  swipe: ["M4 12h12v2H4z", "M6 9h2v8H6z", "M8 7h2v2H8z", "M16 9h4v2h-4z", "M18 11h2v2h-2z", "M16 13h4v2h-4z", "M14 15h6v2h-6z"],
};

export function PixelIcon({
  name,
  className,
  ...props
}: { name: PixelIconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...props}
    >
      {paths[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
