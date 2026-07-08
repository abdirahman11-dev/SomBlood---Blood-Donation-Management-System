/**
 * Signature element: an EKG pulse line. Used as a section divider so the
 * "every donation keeps a pulse going" idea recurs quietly across the app,
 * instead of being a one-off hero graphic.
 */
export default function PulseDivider({ className = "", color = "#C0152F" }) {
  return (
    <svg
      viewBox="0 0 400 40"
      preserveAspectRatio="none"
      className={`h-8 w-full ${className}`}
      aria-hidden="true"
    >
      <path
        d="M0 20 H130 L145 8 L160 32 L175 20 L190 20 L200 4 L212 36 L224 20 H400"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength="1000"
        strokeDasharray="1000"
        className="animate-drawPulse"
      />
    </svg>
  );
}
