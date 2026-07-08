import { AlertCircle, RefreshCw } from "lucide-react";

/**
 * Surfaces fetch/API failures instead of silently leaving a page empty.
 * message can be a raw string or an axios error (we extract the useful part).
 */
export default function ErrorBanner({ error, onRetry }) {
  if (!error) return null;

  const message =
    error?.response?.data?.message ||
    (error?.message === "Network Error"
      ? "Can't reach the server. Is the backend running and is VITE_API_BASE_URL correct?"
      : error?.message) ||
    (typeof error === "string" ? error : "Something went wrong.");

  return (
    <div className="flex items-start justify-between gap-4 rounded-2xl border border-pulse-200 bg-pulse-50 px-4 py-3.5">
      <div className="flex items-start gap-3">
        <AlertCircle size={18} className="mt-0.5 shrink-0 text-pulse-500" />
        <p className="text-sm text-pulse-700">{message}</p>
      </div>
      {onRetry && (
        <button onClick={onRetry} className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-pulse-600 hover:underline">
          <RefreshCw size={14} /> Retry
        </button>
      )}
    </div>
  );
}
