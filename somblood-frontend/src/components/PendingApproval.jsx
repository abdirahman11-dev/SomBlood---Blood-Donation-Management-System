import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import PulseDivider from "./PulseDivider";

export default function PendingApproval() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-canvas px-6 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/10 text-amber-500">
        <ShieldCheck size={26} />
      </span>
      <h1 className="text-xl font-semibold text-ink-900">Your account is awaiting approval</h1>
      <p className="max-w-sm text-sm text-ink-500">
        An admin needs to review and approve your account before you can access
        your dashboard. Check back shortly.
      </p>
      <PulseDivider className="max-w-xs" />
      <button
        onClick={() => { logout(); navigate("/"); }}
        className="btn-secondary"
      >
        Back to home
      </button>
    </div>
  );
}
