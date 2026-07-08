const STYLES = {
  // Urgency
  EMERGENCY: "bg-pulse-500 text-white",
  HIGH: "bg-amber-400 text-ink-900",
  MEDIUM: "bg-ink-200 text-ink-700",
  LOW: "bg-ink-100 text-ink-500",
  // Request status
  OPEN: "bg-pulse-50 text-pulse-600 ring-1 ring-inset ring-pulse-200",
  ACCEPTED: "bg-amber-400/15 text-amber-500 ring-1 ring-inset ring-amber-400/30",
  COMPLETED: "bg-green-50 text-green-600 ring-1 ring-inset ring-green-200",
  CANCELLED: "bg-ink-100 text-ink-400 ring-1 ring-inset ring-ink-200",
  // Generic
  true: "bg-green-50 text-green-600 ring-1 ring-inset ring-green-200",
  false: "bg-ink-100 text-ink-400 ring-1 ring-inset ring-ink-200",
};

export default function Badge({ value, children }) {
  const style = STYLES[value] ?? "bg-ink-100 text-ink-600";
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${style}`}>
      {children ?? value}
    </span>
  );
}
