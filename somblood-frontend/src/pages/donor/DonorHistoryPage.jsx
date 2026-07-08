import { useEffect, useState } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useDonorProfile } from "./DonorProfileContext";
import { getDonationHistory } from "../../services/donationService";
import Loader from "../../components/Loader";
import DataTable from "../../components/DataTable";
import ErrorBanner from "../../components/ErrorBanner";
import { formatDate } from "../../utils/formatters";

export default function DonorHistoryPage() {
  const { profile, loading: profileLoading } = useDonorProfile();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = () => {
    if (!profile) { setLoading(false); return; }
    setLoading(true);
    setError(null);
    getDonationHistory(profile.id).then(({ data }) => setHistory(data)).catch(setError).finally(() => setLoading(false));
  };

  useEffect(load, [profile]);

  if (profileLoading || loading) return <Loader full />;
  if (error) return <ErrorBanner error={error} onRetry={load} />;

  if (!profile) {
    return <p className="text-sm text-ink-500">Complete your donor profile first to see your history.</p>;
  }

  const chartData = buildMonthlySeries(history);

  return (
    <div className="space-y-8">
      <div className="card">
        <p className="mb-4 text-sm font-semibold text-ink-800">Units donated per month</p>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="pulseGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C0152F" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#C0152F" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="#EFEEED" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#8A8681" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "#8A8681" }} axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #EFEEED", fontSize: 13 }} />
            <Area type="monotone" dataKey="units" stroke="#C0152F" strokeWidth={2} fill="url(#pulseGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div>
        <p className="mb-4 text-sm font-semibold text-ink-800">All donations</p>
        <DataTable
          columns={[
            { key: "donationDate", header: "Date", render: (r) => formatDate(r.donationDate) },
            { key: "hospitalName", header: "Hospital" },
            { key: "units", header: "Units" },
            { key: "remarks", header: "Remarks", render: (r) => r.remarks || "—" },
          ]}
          rows={history}
          emptyLabel="No donations recorded yet."
        />
      </div>
    </div>
  );
}

function buildMonthlySeries(history) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const buckets = {};
  history.forEach((d) => {
    const date = new Date(d.donationDate);
    const key = `${months[date.getMonth()]} '${String(date.getFullYear()).slice(2)}`;
    buckets[key] = (buckets[key] || 0) + d.units;
  });
  return Object.entries(buckets).map(([month, units]) => ({ month, units }));
}
