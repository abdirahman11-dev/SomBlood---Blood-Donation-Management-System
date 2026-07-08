import { useEffect, useState } from "react";
import { getAllRequests, deleteBloodRequest, closeBloodRequest } from "../../services/requestService";
import Loader from "../../components/Loader";
import DataTable from "../../components/DataTable";
import Badge from "../../components/Badge";
import SearchBar from "../../components/SearchBar";
import ConfirmDialog from "../../components/ConfirmDialog";
import ErrorBanner from "../../components/ErrorBanner";
import { formatDateTime } from "../../utils/formatters";

export default function AdminRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [confirmId, setConfirmId] = useState(null);
  const [actionError, setActionError] = useState(null);

  const load = () => {
    setLoading(true);
    setError(null);
    getAllRequests().then(({ data }) => setRequests(data)).catch(setError).finally(() => setLoading(false));
  };
  useEffect(load, []);

  if (loading) return <Loader full />;
  if (error) return <ErrorBanner error={error} onRetry={load} />;

  const filtered = requests.filter((r) => `${r.hospitalName} ${r.bloodType}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-5">
      <div className="max-w-sm"><SearchBar value={search} onChange={setSearch} placeholder="Search requests…" /></div>
      {actionError && <ErrorBanner error={actionError} />}

      <DataTable
        columns={[
          { key: "hospitalName", header: "Hospital" },
          { key: "bloodType", header: "Blood type" },
          { key: "unitsNeeded", header: "Units" },
          { key: "urgency", header: "Urgency", render: (r) => <Badge value={r.urgency} /> },
          { key: "status", header: "Status", render: (r) => <Badge value={r.status} /> },
          { key: "requestDate", header: "Posted", render: (r) => formatDateTime(r.requestDate) },
          {
            key: "actions", header: "", render: (r) => (
              <div className="flex gap-2">
                {r.status === "OPEN" && <button onClick={() => closeBloodRequest(r.id).then(load).catch(setActionError)} className="btn-ghost text-xs">Close</button>}
                <button onClick={() => setConfirmId(r.id)} className="btn-ghost text-xs text-pulse-600">Delete</button>
              </div>
            ),
          },
        ]}
        rows={filtered}
        emptyLabel="No requests found."
      />

      <ConfirmDialog
        open={!!confirmId}
        onClose={() => setConfirmId(null)}
        onConfirm={() => deleteBloodRequest(confirmId).then(load).catch(setActionError)}
        title="Delete this request?"
        message="This permanently removes the blood request record."
        confirmLabel="Delete"
      />
    </div>
  );
}
