export default function Loader({ full = false, label = "Loading" }) {
  const content = (
    <div className="flex items-center gap-3 text-ink-500">
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pulse-400 opacity-60" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-pulse-500" />
      </span>
      <span className="text-sm font-medium">{label}…</span>
    </div>
  );

  if (!full) return content;

  return (
    <div className="flex min-h-[50vh] w-full items-center justify-center">
      {content}
    </div>
  );
}
