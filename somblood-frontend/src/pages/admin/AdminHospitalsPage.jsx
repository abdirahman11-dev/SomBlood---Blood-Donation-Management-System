import { useEffect, useState } from "react";
import { getHospitals, deleteHospital } from "../../services/hospitalService";
import Loader from "../../components/Loader";
import DataTable from "../../components/DataTable";
import SearchBar from "../../components/SearchBar";
import ConfirmDialog from "../../components/ConfirmDialog";
import ErrorBanner from "../../components/ErrorBanner";

export default function AdminHospitalsPage() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [confirmId, setConfirmId] = useState(null);
  const [actionError, setActionError] = useState(null);

  const load = () => {
    setLoading(true);
    setError(null);
    getHospitals().then(({ data }) => setHospitals(data)).catch(setError).finally(() => setLoading(false));
  };
  useEffect(load, []);

  if (loading) return <Loader full />;
  if (error) return <ErrorBanner error={error} onRetry={load} />;

  const filtered = hospitals.filter((h) => `${h.name} ${h.city} ${h.email}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-5">
      <div className="max-w-sm"><SearchBar value={search} onChange={setSearch} placeholder="Search hospitals…" /></div>
      {actionError && <ErrorBanner error={actionError} />}

      <DataTable
        columns={[
          { key: "name", header: "Name" },
          { key: "city", header: "City" },
          { key: "email", header: "Email" },
          { key: "phone", header: "Phone" },
          { key: "actions", header: "", render: (h) => <button onClick={() => setConfirmId(h.id)} className="btn-ghost text-xs text-pulse-600">Delete</button> },
        ]}
        rows={filtered}
        emptyLabel="No hospitals found."
      />

      <ConfirmDialog
        open={!!confirmId}
        onClose={() => setConfirmId(null)}
        onConfirm={() => deleteHospital(confirmId).then(load).catch(setActionError)}
        title="Delete this hospital?"
        message="This removes their profile, requests, and inventory records from view."
        confirmLabel="Delete"
      />
    </div>
  );
}
