import { useEffect, useState } from "react";
import { Siren } from "lucide-react";
import { getOpenRequests } from "../../services/requestService";
import { useDonorProfile } from "./DonorProfileContext";
import Loader from "../../components/Loader";
import Badge from "../../components/Badge";
import SearchBar from "../../components/SearchBar";
import ErrorBanner from "../../components/ErrorBanner";
import { formatDateTime } from "../../utils/formatters";

export default function DonorRequestsPage() {
  const { profile } = useDonorProfile();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const load = () => {
    setLoading(true);
    setError(null);
    getOpenRequests().then(({ data }) => setRequests(data)).catch(setError).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const filtered = requests.filter((r) =>
    `${r.hospitalName} ${r.bloodType}`.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loader full />;
  if (error) return <ErrorBanner error={error} onRetry={load} />;

  return (
    <div className="space-y-5">
      <SearchBar value={search} onChange={setSearch} placeholder="Search by hospital or blood type…" />

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ink-200 py-14 text-center">
          <Siren className="mx-auto mb-2 text-ink-300" />
          <p className="text-sm text-ink-400">No open requests match your search.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((r) => {
            const matches = profile && r.bloodType === profile.bloodType;
            return (
              <div key={r.id} className={`card ${matches ? "border-pulse-300 ring-1 ring-pulse-100" : ""}`}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold text-pulse-600">{r.bloodType}</span>
                  <Badge value={r.urgency} />
                </div>
                <p className="mt-3 font-semibold text-ink-900">{r.hospitalName}</p>
                <p className="mt-1 text-sm text-ink-500">{r.unitsNeeded} units needed</p>
                <p className="mt-3 text-xs text-ink-400">Posted {formatDateTime(r.requestDate)}</p>
                {matches && (
                  <p className="mt-3 rounded-lg bg-pulse-50 px-3 py-1.5 text-xs font-semibold text-pulse-600">
                    Matches your blood type — visit the hospital to donate
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
