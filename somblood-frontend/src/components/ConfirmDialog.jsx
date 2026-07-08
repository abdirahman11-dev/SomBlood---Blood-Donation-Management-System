import Modal from "./Modal";
import { AlertTriangle } from "lucide-react";

export default function ConfirmDialog({ open, onClose, onConfirm, title, message, confirmLabel = "Confirm" }) {
  return (
    <Modal open={open} onClose={onClose} title={title} size="sm">
      <div className="flex gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pulse-50 text-pulse-500">
          <AlertTriangle size={18} />
        </span>
        <p className="text-sm text-ink-600">{message}</p>
      </div>
      <div className="mt-6 flex justify-end gap-3">
        <button onClick={onClose} className="btn-ghost">Cancel</button>
        <button
          onClick={() => { onConfirm(); onClose(); }}
          className="rounded-full bg-pulse-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-pulse-600"
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
