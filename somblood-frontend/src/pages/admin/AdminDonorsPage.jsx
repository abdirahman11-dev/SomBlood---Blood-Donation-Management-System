import { useEffect, useState } from "react";
import { getDonors, deleteDonor } from "../../services/donorService";
import Loader from "../../components/Loader";
import DataTable from "../../components/DataTable";
import Badge from "../../components/Badge";
import SearchBar from "../../components/SearchBar";
import ConfirmDialog from "../../components/ConfirmDialog";
import ErrorBanner from "../../components/ErrorBanner";
import { formatDate } from "../../utils/formatters";

export default function AdminDonorsPage() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [confirmId, setConfirmId] = useState(null);
  const [actionError, setActionError] = useState(null);

  const load = () => {
    setLoading(true);
    setError(null);
    getDonors().then(({ data }) => setDonors(data)).catch(setError).finally(() => setLoading(false));
  };
  useEffect(load, []);

  if (loading) return <Loader full />;
  if (error) return <ErrorBanner error={error} onRetry={load} />;

  const filtered = donors.filter((d) =>
    `${d.fullName} ${d.bloodType} ${d.city} ${d.phone}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div className="max-w-sm"><SearchBar value={search} onChange={setSearch} placeholder="Search donors…" /></div>
      {actionError && <ErrorBanner error={actionError} />}

      <DataTable
        columns={[
          { key: "fullName", header: "Name" },
          { key: "bloodType", header: "Blood type" },
          { key: "city", header: "City" },
          { key: "phone", header: "Phone" },
          { key: "available", header: "Available", render: (d) => <Badge value={d.available ? "true" : "false"}>{d.available ? "Yes" : "No"}</Badge> },
          { key: "eligibleToDonate", header: "Eligible", render: (d) => <Badge value={d.eligibleToDonate ? "true" : "false"}>{d.eligibleToDonate ? "Yes" : "No"}</Badge> },
          { key: "lastDonationDate", header: "Last donation", render: (d) => formatDate(d.lastDonationDate) },
          { key: "actions", header: "", render: (d) => <button onClick={() => setConfirmId(d.id)} className="btn-ghost text-xs text-pulse-600">Delete</button> },
        ]}
        rows={filtered}
        emptyLabel="No donors found."
      />

      <ConfirmDialog
        open={!!confirmId}
        onClose={() => setConfirmId(null)}
        onConfirm={() => deleteDonor(confirmId).then(load).catch(setActionError)}
        title="Delete this donor?"
        message="This removes their donor profile and donation history from view."
        confirmLabel="Delete"
      />
    </div>
  );
}
