import { Link } from "react-router-dom";
import { HeartCrack } from "lucide-react";
import PulseDivider from "../components/PulseDivider";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[calc(100vh-73px)] flex-col items-center justify-center px-6 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-pulse-50 text-pulse-500">
        <HeartCrack size={26} />
      </span>
      <h1 className="mt-6 text-3xl font-semibold text-ink-900">Flatline. Page not found.</h1>
      <p className="mt-2 max-w-sm text-sm text-ink-500">
        The page you're looking for doesn't exist, or you don't have access to it.
      </p>
      <PulseDivider className="mt-8 max-w-xs" />
      <Link to="/" className="btn-primary mt-8">Back to safety</Link>
    </div>
  );
}
