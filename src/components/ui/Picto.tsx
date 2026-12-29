import { Children, Fragment, cloneElement, isValidElement, type ReactElement } from "react";

// One-stroke pictograms: 24px grid, round caps, drawn with currentColor.
const PATHS: Record<string, ReactElement> = {
  consejo: (
    <>
      <path d="M4 5h16v11H10l-6 4V5z" />
      <path d="M12 7.8v5.4M9.3 10.5h5.4" />
    </>
  ),
  glucosa: (
    <>
      <path d="M12 3c2.8 3.8 6 7.4 6 11a6 6 0 0 1-12 0c0-3.6 3.2-7.2 6-11z" />
      <path d="M9.2 14.5a2.8 2.8 0 0 0 2.8 2.8" />
    </>
  ),
  bolsa: (
    <>
      <path d="M5 8h14l-1.2 12H6.2L5 8z" />
      <path d="M9 10V6.5a3 3 0 0 1 6 0V10" />
    </>
  ),
  capsula: (
    <>
      <path d="M4.9 13.4l8.5-8.5a3.5 3.5 0 0 1 5 5l-8.5 8.5a3.5 3.5 0 0 1-5-5z" />
      <path d="M9.2 9.1l5 5" />
    </>
  ),
  crema: (
    <>
      <path d="M8.5 3h7v3.5l-1.2 14.5H9.7L8.5 6.5V3z" />
      <path d="M8.5 6.5h7M10.5 11h3" />
    </>
  ),
  pendiente: (
    <>
      <path d="M8 10a4.5 4.5 0 1 1 9 0c0 2.8-2.6 3.6-2.6 6.4a2.6 2.6 0 0 1-4.7 1.5" />
      <circle cx="9.3" cy="19.2" r="1.6" />
    </>
  ),
  ojo: (
    <>
      <path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z" />
      <circle cx="12" cy="12" r="2.8" />
    </>
  ),
  idiomas: (
    <>
      <path d="M3 4h11v8H8l-5 3.5V4z" />
      <path d="M17 8h4v8.5h-2.5V20L14 16.5h-3.5V15" />
    </>
  ),
  persona: (
    <>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M4.5 20.5c.6-4 3.6-6.2 7.5-6.2s6.9 2.2 7.5 6.2" />
    </>
  ),
  cerca: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  caja: (
    <>
      <path d="M3 8l9-4 9 4-9 4-9-4z" />
      <path d="M3 8v8.8l9 4.2 9-4.2V8M12 12v9" />
    </>
  ),
  buscar: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M15 15l5.5 5.5" />
    </>
  ),
  telefono: (
    <path d="M5 3.5h3.6l1.8 4.6-2.3 1.4a11 11 0 0 0 6.4 6.4l1.4-2.3 4.6 1.8V19a1.9 1.9 0 0 1-2 1.9A16.4 16.4 0 0 1 3.1 5.5 1.9 1.9 0 0 1 5 3.5z" />
  ),
  correo: (
    <>
      <path d="M3 5.5h18v13H3v-13z" />
      <path d="M3.5 6l8.5 6.5L20.5 6" />
    </>
  ),
  reloj: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5.2l3.4 2.1" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <path d="M17 6.9v.1" />
    </>
  ),
  flecha: <path d="M4 12h15M13.5 6.5L19 12l-5.5 5.5" />,
  'flecha-abajo': <path d="M12 4v15M6.5 13.5L12 19l5.5-5.5" />,
  chevron: <path d="M9 5.5l6.5 6.5L9 18.5" />,
  cerrar: <path d="M6 6l12 12M18 6L6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
  mas: <path d="M12 5v14M5 12h14" />,
  menos: <path d="M5 12h14" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  papelera: (
    <>
      <path d="M4.5 7h15M9.5 7V4.5h5V7" />
      <path d="M6.5 7l1 13h9l1-13M10.3 10.5v6M13.7 10.5v6" />
    </>
  ),
};

// pathLength=1 on every shape lets the scroll-drawn variant use a dasharray of 1.
function shapes(el: ReactElement | undefined) {
  if (!el) return null;
  const kids = el.type === Fragment ? (el.props as { children: React.ReactNode }).children : el;
  return Children.map(kids, (c) =>
    isValidElement(c) ? cloneElement(c as ReactElement<{ pathLength?: number }>, { pathLength: 1 }) : c,
  );
}

export type PictoName = keyof typeof PATHS;

export default function Picto({
  name,
  className = "h-6 w-6",
  strokeWidth = 1.75,
  draw = false,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
  draw?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={`${className}${draw ? " draw-stroke" : ""}`}
    >
      {shapes(PATHS[name])}
    </svg>
  );
}

export function WhatsAppGlyph({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
    </svg>
  );
}
