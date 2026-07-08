export default function Logo({ light = false }) {
  return (
    <div className="flex items-center gap-2">
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0">
        <rect width="32" height="32" rx="8" fill="#C0152F" />
        <path
          d="M4 16h5l2-6 4 12 3-9 2 3h8"
          stroke="#FAF9F7"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={`font-display text-lg font-semibold tracking-tight ${light ? "text-white" : "text-ink-900"}`}>
        Som<span className="text-pulse-500">Blood</span>
      </span>
    </div>
  );
}
