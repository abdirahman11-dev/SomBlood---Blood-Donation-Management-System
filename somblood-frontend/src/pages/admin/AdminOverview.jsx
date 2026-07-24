import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Droplet, Hospital, Siren, UserCheck } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import StatCard from "../../components/StatCard";
import Loader from "../../components/Loader";
import Badge from "../../components/Badge";
import ErrorBanner from "../../components/ErrorBanner";
import { getUsers } from "../../services/userService";
import { getDonors } from "../../services/donorService";
import { getHospitals } from "../../services/hospitalService";
import { getAllRequests } from "../../services/requestService";
import { getAllDonations } from "../../services/donationService";

export default function AdminOverview() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    setError(null);
    Promise.all([getUsers(), getDonors(), getHospitals(), getAllRequests(), getAllDonations()])
      .then(([users, donors, hospitals, requests, donations]) => {
        setData({
          users: users.data,
          donors: donors.data,
          hospitals: hospitals.data,
          requests: requests.data,
          donations: donations.data,
        });
      })
      .catch(setError)
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  if (loading) return <Loader full />;
  if (error) return <ErrorBanner error={error} onRetry={load} />;
  if (!data) return null;

  const pendingApprovals = data.users.filter((u) => !u.enabled);
  const openRequests = data.requests.filter((r) => r.status === "OPEN");
  const chartData = buildMonthlySeries(data.donations);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total donors" value={data.donors.length} icon={Droplet} />
        <StatCard label="Total hospitals" value={data.hospitals.length} icon={Hospital} accent="ink" />
        <StatCard label="Open requests" value={openRequests.length} icon={Siren} accent="amber" />
        <StatCard label="Pending approvals" value={pendingApprovals.length} icon={UserCheck} />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="card">
          <p className="mb-4 text-sm font-semibold text-ink-800">Donations recorded per month (network-wide)</p>
          {chartData.length === 0 ? (
            <p className="py-12 text-center text-sm text-ink-400">No donations recorded yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData}>
                <CartesianGrid vertical={false} stroke="#EFEEED" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#8A8681" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#8A8681" }} axisLine={false} tickLine={false} allowDecimals={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #EFEEED", fontSize: 13 }} />
                <Bar dataKey="units" fill="#C0152F" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="card">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-semibold text-ink-800">Pending account approvals</p>
            <Link to="/admin/users" className="text-sm font-semibold text-pulse-600 hover:underline">Review all</Link>
          </div>
          {pendingApprovals.length === 0 ? (
            <p className="py-12 text-center text-sm text-ink-400">Nothing waiting on you — nice.</p>
          ) : (
            <div className="space-y-3">
              {pendingApprovals.slice(0, 5).map((u) => (
                <div key={u.id} className="flex items-center justify-between rounded-xl bg-ink-50/60 px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-ink-800">{u.fullName}</p>
                    <p className="text-xs text-ink-400">{u.email}</p>
                  </div>
                  <Badge value="false">{(u.role || "").replace("ROLE_", "")}</Badge>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function buildMonthlySeries(donations) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const buckets = {};
  donations.forEach((d) => {
    const date = new Date(d.donationDate);
    const key = `${months[date.getMonth()]} '${String(date.getFullYear()).slice(2)}`;
    buckets[key] = (buckets[key] || 0) + d.units;
  });
  return Object.entries(buckets).map(([month, units]) => ({ month, units }));
}
