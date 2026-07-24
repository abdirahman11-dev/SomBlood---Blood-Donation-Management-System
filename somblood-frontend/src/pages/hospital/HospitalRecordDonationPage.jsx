import { useEffect, useState, useRef } from "react";
import { Droplets } from "lucide-react";
import { useHospitalProfile } from "./HospitalProfileContext";
import { getDonors } from "../../services/donorService";
import { getAllRequests } from "../../services/requestService";
import { recordDonation } from "../../services/donationService";
import SearchBar from "../../components/SearchBar";
import Loader from "../../components/Loader";
import ErrorBanner from "../../components/ErrorBanner";
import FormField, { inputClass } from "../../components/FormField";
import { validate, rules } from "../../utils/validators";

export default function HospitalRecordDonationPage() {
  const { profile } = useHospitalProfile();
  const [donors, setDonors] = useState([]);
  const [openRequests, setOpenRequests] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedDonor, setSelectedDonor] = useState(null);
  const [form, setForm] = useState({ bloodRequestId: "", units: "", donationDate: new Date().toISOString().slice(0, 10), remarks: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [message, setMessage] = useState("");

  const fieldRefs = { units: useRef(null), donationDate: useRef(null) };

  const load = () => {
    if (!profile) return;
    setLoading(true);
    setLoadError(null);
    Promise.all([getDonors(), getAllRequests()])
      .then(([donorsRes, requestsRes]) => {
        setDonors(donorsRes.data);
        setOpenRequests(requestsRes.data.filter((r) => r.hospitalId === profile.id && r.status === "OPEN"));
      })
      .catch(setLoadError)
      .finally(() => setLoading(false));
  };

  useEffect(load, [profile]);

  if (!profile) return <p className="text-sm text-ink-500">Register your hospital first.</p>;
  if (loading) return <Loader full />;
  if (loadError) return <ErrorBanner error={loadError} onRetry={load} />;

  const filteredDonors = donors.filter((d) =>
    d.available && `${d.fullName} ${d.bloodType} ${d.city}`.toLowerCase().includes(search.toLowerCase())
  );

  const validationSchema = {
    units: [rules.required("Units"), rules.positiveInteger("Units")],
    donationDate: [rules.required("Date")],
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    setMessage("");

    if (!selectedDonor) {
      setSubmitError("Select a donor from the list first.");
      return;
    }

    const { errors, firstInvalidField } = validate(form, validationSchema);
    setFieldErrors(errors);
    if (firstInvalidField) {
      fieldRefs[firstInvalidField]?.current?.focus();
      return;
    }

    setSaving(true);
    try {
      await recordDonation({
        donorId: selectedDonor.id,
        hospitalId: profile.id,
        bloodRequestId: form.bloodRequestId ? Number(form.bloodRequestId) : null,
        units: Number(form.units),
        donationDate: form.donationDate,
        remarks: form.remarks,
      });
      setMessage(`Donation recorded for ${selectedDonor.fullName}. Inventory updated automatically.`);
      setSelectedDonor(null);
      setForm({ bloodRequestId: "", units: "", donationDate: new Date().toISOString().slice(0, 10), remarks: "" });
      setFieldErrors({});
    } catch (err) {
      setSubmitError(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <p className="label">Step 1 — find the donor</p>
        <SearchBar value={search} onChange={setSearch} placeholder="Search by name, blood type or city…" />
        <div className="mt-3 max-h-96 space-y-2 overflow-y-auto">
          {filteredDonors.map((d) => (
            <button
              type="button"
              key={d.id}
              onClick={() => setSelectedDonor(d)}
              className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${
                selectedDonor?.id === d.id ? "border-pulse-400 bg-pulse-50" : "border-ink-100 bg-white hover:border-ink-200"
              }`}
            >
              <div>
                <p className="text-sm font-semibold text-ink-800">{d.fullName}</p>
                <p className="text-xs text-ink-400">{d.city} · {d.eligibleToDonate ? "Eligible" : "Not eligible yet"}</p>
              </div>
              <span className="font-mono text-sm font-semibold text-pulse-600">{d.bloodType}</span>
            </button>
          ))}
          {filteredDonors.length === 0 && <p className="py-8 text-center text-sm text-ink-400">No available donors match.</p>}
        </div>
      </div>

      <div>
        <p className="label">Step 2 — record the donation</p>
        <form onSubmit={handleSubmit} className="card space-y-4" noValidate>
          {message && <p className="rounded-xl bg-ink-50 px-4 py-2.5 text-sm text-ink-700">{message}</p>}
          {submitError && <ErrorBanner error={submitError} />}

          {selectedDonor ? (
            <div className="flex items-center gap-3 rounded-xl bg-pulse-50 px-4 py-3">
              <Droplets size={18} className="text-pulse-500" />
              <div>
                <p className="text-sm font-semibold text-ink-800">{selectedDonor.fullName}</p>
                <p className="text-xs text-ink-500">{selectedDonor.bloodType} · {selectedDonor.city}</p>
              </div>
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-ink-200 px-4 py-3 text-sm text-ink-400">
              Select a donor from the list first.
            </p>
          )}

          {!selectedDonor?.eligibleToDonate && selectedDonor && (
            <p className="rounded-xl bg-amber-400/10 px-4 py-2.5 text-sm text-amber-600">
              This donor is inside the 90-day eligibility window — recording will be rejected by the system.
            </p>
          )}

          <FormField label="Link to an open request (optional)">
            <select className="input" value={form.bloodRequestId}
              onChange={(e) => setForm({ ...form, bloodRequestId: e.target.value })}>
              <option value="">Walk-in donation</option>
              {openRequests.map((r) => (
                <option key={r.id} value={r.id}>{r.bloodType} · {r.unitsNeeded} units needed</option>
              ))}
            </select>
          </FormField>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Units" error={fieldErrors.units} hint="Whole numbers only">
              <input
                ref={fieldRefs.units}
                type="text"
                inputMode="numeric"
                className={inputClass(fieldErrors.units)}
                value={form.units}
                onChange={(e) => setForm({ ...form, units: e.target.value })}
              />
            </FormField>
            <FormField label="Date" error={fieldErrors.donationDate}>
              <input
                ref={fieldRefs.donationDate}
                type="date"
                className={inputClass(fieldErrors.donationDate)}
                value={form.donationDate}
                onChange={(e) => setForm({ ...form, donationDate: e.target.value })}
              />
            </FormField>
          </div>

          <FormField label="Remarks (optional)">
            <input className="input" value={form.remarks}
              onChange={(e) => setForm({ ...form, remarks: e.target.value })} placeholder="Any notes" />
          </FormField>

          <button type="submit" disabled={!selectedDonor || saving} className="btn-primary w-full">
            {saving ? "Recording…" : "Record donation"}
          </button>
        </form>
      </div>
    </div>
  );
}
