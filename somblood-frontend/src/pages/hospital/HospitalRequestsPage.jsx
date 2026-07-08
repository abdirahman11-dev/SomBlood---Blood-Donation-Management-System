import { useEffect, useState, useRef } from "react";
import { Plus } from "lucide-react";
import { useHospitalProfile } from "./HospitalProfileContext";
import { getAllRequests, createBloodRequest, closeBloodRequest, deleteBloodRequest } from "../../services/requestService";
import { getBloodTypes } from "../../services/lookupService";
import Loader from "../../components/Loader";
import Modal from "../../components/Modal";
import ConfirmDialog from "../../components/ConfirmDialog";
import DataTable from "../../components/DataTable";
import Badge from "../../components/Badge";
import ErrorBanner from "../../components/ErrorBanner";
import FormField, { inputClass } from "../../components/FormField";
import { validate, rules } from "../../utils/validators";
import { formatDateTime } from "../../utils/formatters";

export default function HospitalRequestsPage() {
  const { profile } = useHospitalProfile();
  const [requests, setRequests] = useState([]);
  const [bloodTypes, setBloodTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmId, setConfirmId] = useState(null);
  const [form, setForm] = useState({ bloodTypeId: "", unitsNeeded: "", urgency: "MEDIUM" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [saving, setSaving] = useState(false);

  const fieldRefs = { bloodTypeId: useRef(null), unitsNeeded: useRef(null) };

  const load = () => {
    if (!profile) return;
    setLoading(true);
    setError(null);
    getAllRequests()
      .then(({ data }) => setRequests(data.filter((r) => r.hospitalId === profile.id)))
      .catch(setError)
      .finally(() => setLoading(false));
  };

  useEffect(() => { getBloodTypes().then(({ data }) => setBloodTypes(data)).catch(setError); }, []);
  useEffect(load, [profile]);

  if (!profile) return <p className="text-sm text-ink-500">Register your hospital first.</p>;
  if (loading) return <Loader full />;
  if (error) return <ErrorBanner error={error} onRetry={load} />;

  const validationSchema = {
    bloodTypeId: [rules.required("Blood type")],
    unitsNeeded: [rules.required("Units needed"), rules.positiveInteger("Units needed")],
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitError(null);

    const { errors, firstInvalidField } = validate(form, validationSchema);
    setFieldErrors(errors);
    if (firstInvalidField) {
      fieldRefs[firstInvalidField]?.current?.focus();
      return;
    }

    setSaving(true);
    try {
      await createBloodRequest({ ...form, bloodTypeId: Number(form.bloodTypeId), unitsNeeded: Number(form.unitsNeeded) });
      setModalOpen(false);
      setForm({ bloodTypeId: "", unitsNeeded: "", urgency: "MEDIUM" });
      setFieldErrors({});
      load();
    } catch (err) {
      setSubmitError(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <button onClick={() => setModalOpen(true)} className="btn-primary">
          <Plus size={16} /> New request
        </button>
      </div>

      <DataTable
        columns={[
          { key: "bloodType", header: "Blood type" },
          { key: "unitsNeeded", header: "Units" },
          { key: "urgency", header: "Urgency", render: (r) => <Badge value={r.urgency} /> },
          { key: "status", header: "Status", render: (r) => <Badge value={r.status} /> },
          { key: "requestDate", header: "Posted", render: (r) => formatDateTime(r.requestDate) },
          {
            key: "actions", header: "", render: (r) => (
              <div className="flex gap-2">
                {r.status === "OPEN" && (
                  <button onClick={() => closeBloodRequest(r.id).then(load)} className="btn-ghost text-xs">Close</button>
                )}
                <button onClick={() => setConfirmId(r.id)} className="btn-ghost text-xs text-pulse-600">Delete</button>
              </div>
            ),
          },
        ]}
        rows={requests}
        emptyLabel="No blood requests posted yet."
      />

      <Modal open={modalOpen} onClose={() => { setModalOpen(false); setFieldErrors({}); }} title="Post a blood request">
        <form onSubmit={handleCreate} className="space-y-4" noValidate>
          {submitError && <ErrorBanner error={submitError} />}

          <FormField label="Blood type" error={fieldErrors.bloodTypeId}>
            <select
              ref={fieldRefs.bloodTypeId}
              className={inputClass(fieldErrors.bloodTypeId)}
              value={form.bloodTypeId}
              onChange={(e) => setForm({ ...form, bloodTypeId: e.target.value })}
            >
              <option value="">Select</option>
              {bloodTypes.map((b) => <option key={b.id} value={b.id}>{b.type}</option>)}
            </select>
          </FormField>

          <FormField label="Units needed" error={fieldErrors.unitsNeeded} hint="Whole numbers only, e.g. 3">
            <input
              ref={fieldRefs.unitsNeeded}
              type="text"
              inputMode="numeric"
              className={inputClass(fieldErrors.unitsNeeded)}
              value={form.unitsNeeded}
              onChange={(e) => setForm({ ...form, unitsNeeded: e.target.value })}
              placeholder="e.g. 3"
            />
          </FormField>

          <FormField label="Urgency">
            <select className="input" value={form.urgency}
              onChange={(e) => setForm({ ...form, urgency: e.target.value })}>
              <option value="EMERGENCY">Emergency</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
          </FormField>

          <button type="submit" disabled={saving} className="btn-primary w-full">
            {saving ? "Posting…" : "Post request"}
          </button>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!confirmId}
        onClose={() => setConfirmId(null)}
        onConfirm={() => deleteBloodRequest(confirmId).then(load)}
        title="Delete request?"
        message="This will permanently remove the blood request."
        confirmLabel="Delete"
      />
    </div>
  );
}
