/**
 * Single inline-SVG icon set — keeps the site dependency-free and offline-safe.
 * All paths are drawn on a 24x24 grid with currentColor strokes.
 */
const paths = {
  home: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  building: (
    <>
      <path d="M3 21h18M5 21V6l7-3 7 3v15" />
      <path d="M9 9h2M13 9h2M9 13h2M13 13h2M9 17h2M13 17h2" />
    </>
  ),
  structure: (
    <>
      <path d="M4 20V4h16v16" />
      <path d="M4 12h16M12 4v16M4 4l8 8M20 4l-8 8" />
    </>
  ),
  brick: (
    <>
      <path d="M3 6h18v4H3zM3 14h18v4H3z" />
      <path d="M9 6v4M15 6v4M6 14v4M12 14v4M18 14v4" />
    </>
  ),
  renovate: (
    <>
      <path d="M3 21h18" />
      <path d="M5 21V9l7-5 7 5v12" />
      <path d="m14 12 4 4-3 3-4-4z" />
    </>
  ),
  interior: (
    <>
      <path d="M3 5h18v6H3z" />
      <path d="M5 11v8M19 11v8M8 15h8v4H8z" />
    </>
  ),
  tile: (
    <>
      <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
    </>
  ),
  paint: (
    <>
      <path d="M4 4h12v6H4zM10 10v4M9 14h2v7H9z" />
      <path d="M16 5h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-3" />
    </>
  ),
  plumb: (
    <>
      <path d="M7 3v6a5 5 0 0 0 5 5 5 5 0 0 1 5 5v2" />
      <path d="M4 3h6M14 19h6" />
    </>
  ),
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  weld: (
    <>
      <path d="m3 21 6-6M8 8l8 8" />
      <path d="M14 4h6v6M20 4l-6 6" />
    </>
  ),
  road: (
    <>
      <path d="M6 21 9 3M18 21 15 3" />
      <path d="M12 4v3M12 11v3M12 18v3" />
    </>
  ),
  shop: (
    <>
      <path d="M3 9h18l-1-5H4z" />
      <path d="M5 9v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9" />
      <path d="M9 21v-6h6v6" />
    </>
  ),
  shed: (
    <>
      <path d="M2 10 12 4l10 6" />
      <path d="M4 10v11h16V10" />
      <path d="M9 21v-7h6v7" />
    </>
  ),
  shield: <path d="M12 3 5 6v6c0 4.5 3 7.7 7 9 4-1.3 7-4.5 7-9V6z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  badge: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="m8 14-1 7 5-3 5 3-1-7" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20a6 6 0 0 1 12 0" />
      <path d="M16 6a3 3 0 0 1 0 6M17 20a6 6 0 0 0-2-4.5" />
    </>
  ),
  doc: (
    <>
      <path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V7z" />
      <path d="M14 3v4h4M9 12h6M9 16h4" />
    </>
  ),
  tools: (
    <>
      <path d="M14 6a4 4 0 0 1 5 5l-8 8-3-3 8-8a4 4 0 0 1-2-2z" />
      <path d="m6 6 3 3M4 14l6 6" />
    </>
  ),
  check: <path d="m5 13 4 4 10-10" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
    </>
  ),
  rupee: (
    <>
      <path d="M7 4h10M7 9h10M16 4c0 3.3-2.4 5-6 5h-.5l7.5 10" />
      <path d="M7 9h2" />
    </>
  ),
  expand: <path d="M9 4H4v5M15 4h5v5M15 20h5v-5M9 20H4v-5" />,
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5z" />
      <path d="m3 13 9 5 9-5M3 17l9 5 9-5" />
    </>
  ),
  phone: (
    <path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a1 1 0 0 1-1 1A17 17 0 0 1 4 4a1 1 0 0 1 1-1z" />
  ),
  mail: (
    <>
      <path d="M3 6h18v12H3z" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  ruler: (
    <>
      <path d="M3 15 15 3l6 6L9 21z" />
      <path d="m7 11 2 2M10 8l2 2M13 5l2 2" />
    </>
  ),
  calendar: (
    <>
      <path d="M4 6h16v15H4z" />
      <path d="M4 10h16M9 3v4M15 3v4" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6 18 18M18 6 6 18" />,
  whatsapp: (
    <>
      <path d="M3 21l1.6-4.4A8.5 8.5 0 1 1 8 20.2z" />
      <path d="M9 9c0 3 3 6 6 6l1.5-1.5-2-1.5-1 1c-1-.5-2-1.5-2.5-2.5l1-1L10.5 7.5z" />
    </>
  ),
}

export default function Icon({ name, size = 22, strokeWidth = 1.7, ...rest }) {
  const d = paths[name] || paths.check
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {d}
    </svg>
  )
}
