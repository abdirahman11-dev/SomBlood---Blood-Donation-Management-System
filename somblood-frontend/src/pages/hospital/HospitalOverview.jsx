import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Hospital, Siren, Boxes, Droplets } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import StatCard from "../../components/StatCard";
import Loader from "../../components/Loader";
import Badge from "../../components/Badge";
import ErrorBanner from "../../components/ErrorBanner";
import { useHospitalProfile } from "./HospitalProfileContext";
import { getAllRequests } from "../../services/requestService";
import { getInventoryByHospital } from "../../services/inventoryService";

const COLORS = ["#C0152F", "#E2921A", "#635F5B", "#D5636D", "#7A0C1E", "#8A8681", "#F5A623", "#B7B4AF"];

export default function HospitalOverview() {
  const { profile, loading, error, refresh } = useHospitalProfile();
  const [requests, setRequests] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [secondaryError, setSecondaryError] = useState(null);

  useEffect(() => {
    if (!profile) return;
    setSecondaryError(null);
    getAllRequests()
      .then(({ data }) => setRequests(data.filter((r) => r.hospitalId === profile.id)))
      .catch(setSecondaryError);
    getInventoryByHospital(profile.id).then(({ data }) => setInventory(data)).catch(setSecondaryError);
  }, [profile]);

  if (loading) return <Loader full />;

  if (error) return <ErrorBanner error={error} onRetry={refresh} />;

  if (!profile) {
    return (
      <div className="card text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-pulse-50 text-pulse-500">
          <Hospital size={22} />
        </span>
        <h2 className="mt-4 text-lg font-semibold text-ink-900">Register your hospital to get started</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm text-ink-500">
          Once registered, you can post blood requests, track inventory, and record donations.
        </p>
        <Link to="/hospital/profile" className="btn-primary mt-6">Register hospital</Link>
      </div>
    );
  }

  const openCount = requests.filter((r) => r.status === "OPEN").length;
  const totalUnits = inventory.reduce((sum, i) => sum + i.availableUnits, 0);
  const chartData = inventory.filter((i) => i.availableUnits > 0).map((i) => ({ name: i.bloodType, value: i.availableUnits }));

  return (
    <div className="space-y-8">
      {secondaryError && <ErrorBanner error={secondaryError} />}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Open requests" value={openCount} icon={Siren} />
        <StatCard label="Total units in stock" value={totalUnits} icon={Boxes} accent="ink" />
        <StatCard label="Blood types tracked" value={inventory.length} icon={Droplets} accent="amber" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="card">
          <p className="mb-4 text-sm font-semibold text-ink-800">Inventory by blood type</p>
          {chartData.length === 0 ? (
            <p className="py-12 text-center text-sm text-ink-400">No inventory recorded yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
                  {chartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #EFEEED", fontSize: 13 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="card">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-semibold text-ink-800">Recent requests</p>
            <Link to="/hospital/requests" className="text-sm font-semibold text-pulse-600 hover:underline">Manage</Link>
          </div>
          {requests.length === 0 ? (
            <p className="py-12 text-center text-sm text-ink-400">You haven't posted any requests yet.</p>
          ) : (
            <div className="space-y-3">
              {requests.slice(0, 5).map((r) => (
                <div key={r.id} className="flex items-center justify-between rounded-xl bg-ink-50/60 px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-ink-800">{r.bloodType} · {r.unitsNeeded} units</p>
                    <Badge value={r.urgency} />
                  </div>
                  <Badge value={r.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
