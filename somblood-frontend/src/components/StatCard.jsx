export default function StatCard({ label, value, icon: Icon, accent = "pulse", suffix }) {
  const accents = {
    pulse: "text-pulse-600 bg-pulse-50",
    amber: "text-amber-500 bg-amber-400/10",
    ink: "text-ink-700 bg-ink-100",
  };
  return (
    <div className="card flex items-start justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">{label}</p>
        <p className="mt-2 font-mono text-3xl font-semibold text-ink-900">
          {value}
          {suffix && <span className="ml-1 text-sm text-ink-400">{suffix}</span>}
        </p>
      </div>
      {Icon && (
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${accents[accent]}`}>
          <Icon size={20} strokeWidth={2} />
        </span>
      )}
    </div>
  );
}
