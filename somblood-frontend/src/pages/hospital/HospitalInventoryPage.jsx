import { useEffect, useState } from "react";
import { useHospitalProfile } from "./HospitalProfileContext";
import { getInventoryByHospital, upsertInventory } from "../../services/inventoryService";
import { getBloodTypes } from "../../services/lookupService";
import Loader from "../../components/Loader";
import ErrorBanner from "../../components/ErrorBanner";
import { formatDateTime } from "../../utils/formatters";

export default function HospitalInventoryPage() {
  const { profile } = useHospitalProfile();
  const [inventory, setInventory] = useState([]);
  const [bloodTypes, setBloodTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [savingId, setSavingId] = useState(null);
  const [rowErrors, setRowErrors] = useState({});

  const load = () => {
    if (!profile) return;
    setLoading(true);
    setError(null);
    getInventoryByHospital(profile.id).then(({ data }) => setInventory(data)).catch(setError).finally(() => setLoading(false));
  };

  useEffect(() => { getBloodTypes().then(({ data }) => setBloodTypes(data)).catch(setError); }, []);
  useEffect(load, [profile]);

  if (!profile) return <p className="text-sm text-ink-500">Register your hospital first.</p>;
  if (loading) return <Loader full />;
  if (error) return <ErrorBanner error={error} onRetry={load} />;

  const rows = bloodTypes.map((bt) => {
    const existing = inventory.find((i) => i.bloodType === bt.type);
    return existing ?? { bloodTypeId: bt.id, bloodType: bt.type, availableUnits: 0, hospitalId: profile.id };
  });

  const handleUpdate = async (row, rawValue) => {
    // Must be a whole, non-negative number - reject letters/decimals instead of silently sending garbage
    if (!/^\d+$/.test(String(rawValue).trim())) {
      setRowErrors((prev) => ({ ...prev, [row.bloodTypeId]: "Whole numbers only" }));
      return;
    }
    setRowErrors((prev) => ({ ...prev, [row.bloodTypeId]: null }));
    setSavingId(row.bloodTypeId);
    try {
      await upsertInventory({
        hospitalId: profile.id,
        bloodTypeId: row.bloodTypeId,
        availableUnits: Number(rawValue),
      });
      load();
    } catch (err) {
      setRowErrors((prev) => ({ ...prev, [row.bloodTypeId]: err.response?.data?.message || "Could not save" }));
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {rows.map((row) => (
        <div key={row.bloodTypeId} className="card">
          <div className="flex items-center justify-between">
            <span className="font-mono text-lg font-semibold text-pulse-600">{row.bloodType}</span>
            {savingId === row.bloodTypeId && <span className="text-xs text-ink-400">Saving…</span>}
          </div>
          <input
            type="text"
            inputMode="numeric"
            defaultValue={row.availableUnits}
            onBlur={(e) => handleUpdate(row, e.target.value)}
            className={`input mt-3 font-mono ${rowErrors[row.bloodTypeId] ? "border-pulse-400 ring-2 ring-pulse-100" : ""}`}
          />
          {rowErrors[row.bloodTypeId] ? (
            <p className="mt-1.5 text-xs font-medium text-pulse-600">{rowErrors[row.bloodTypeId]}</p>
          ) : (
            <p className="mt-2 text-xs text-ink-400">units available</p>
          )}
          {row.lastUpdated && (
            <p className="mt-2 text-[11px] text-ink-300">Updated {formatDateTime(row.lastUpdated)}</p>
          )}
        </div>
      ))}
    </div>
  );
}
