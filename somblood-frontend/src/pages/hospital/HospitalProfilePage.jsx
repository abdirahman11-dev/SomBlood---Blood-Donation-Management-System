import { useEffect, useState, useRef } from "react";
import { Hospital } from "lucide-react";
import { useHospitalProfile } from "./HospitalProfileContext";
import {
  createHospitalProfile,
  updateHospital,
} from "../../services/hospitalService";
import { getCities } from "../../services/lookupService";
import Loader from "../../components/Loader";
import ErrorBanner from "../../components/ErrorBanner";
import FormField, { inputClass } from "../../components/FormField";
import { validate, rules } from "../../utils/validators";

export default function HospitalProfilePage() {
  const {
    profile,
    loading,
    error: profileError,
    refresh,
  } = useHospitalProfile();
  const [cities, setCities] = useState([]);
  const [lookupError, setLookupError] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    cityId: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [submitError, setSubmitError] = useState(null);

  const fieldRefs = {
    name: useRef(null),
    email: useRef(null),
    phone: useRef(null),
    cityId: useRef(null),
  };

  const loadCities = () => {
    setLookupError(null);
    getCities()
      .then(({ data }) => setCities(data))
      .catch(setLookupError);
  };
  useEffect(loadCities, []);

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        address: profile.address ?? "",
        cityId: cities.find((c) => c.name === profile.city)?.id ?? "",
      });
    }
  }, [profile, cities]);

  if (loading) return <Loader full />;
  if (profileError)
    return <ErrorBanner error={profileError} onRetry={refresh} />;

  const validationSchema = {
    name: [rules.required("Hospital name"), rules.lettersOnly("Hospital name")],
    email: [rules.required("Email"), rules.email("Email")],
    phone: [rules.required("Phone"), rules.phone("Phone")],
    cityId: [rules.required("City")],
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    setMessage("");

    const { errors, firstInvalidField } = validate(form, validationSchema);
    setFieldErrors(errors);
    if (firstInvalidField) {
      fieldRefs[firstInvalidField]?.current?.focus();
      return;
    }

    setSaving(true);
    const payload = { ...form, cityId: Number(form.cityId) };
    try {
      if (profile) await updateHospital(profile.id, payload);
      else await createHospitalProfile(payload);
      await refresh();
      setMessage("Hospital profile saved.");
    } catch (err) {
      setSubmitError(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-lg">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-pulse-50 text-pulse-500">
          <Hospital size={20} />
        </span>
        <div>
          <h1 className="text-lg font-semibold text-ink-900">
            {profile ? "Edit hospital profile" : "Register your hospital"}
          </h1>
          <p className="text-sm text-ink-500">
            This is what donors and admins will see.
          </p>
        </div>
      </div>

      {lookupError && <ErrorBanner error={lookupError} onRetry={loadCities} />}

      <form onSubmit={handleSubmit} className="card mt-4 space-y-4" noValidate>
        {message && (
          <p className="rounded-xl bg-ink-50 px-4 py-2.5 text-sm text-ink-700">
            {message}
          </p>
        )}
        {submitError && <ErrorBanner error={submitError} />}

        <FormField label="Hospital name" error={fieldErrors.name}>
          <input
            ref={fieldRefs.name}
            className={inputClass(fieldErrors.name)}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Banadir Hospital"
          />
        </FormField>

        <FormField label="Hospital email" error={fieldErrors.email}>
          <input
            ref={fieldRefs.email}
            type="email"
            className={inputClass(fieldErrors.email)}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="contact@hospital.so"
          />
        </FormField>

        <FormField label="Phone" error={fieldErrors.phone}>
          <input
            ref={fieldRefs.phone}
            className={inputClass(fieldErrors.phone)}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+252 6xx xxx xxx"
          />
        </FormField>

        <FormField label="City" error={fieldErrors.cityId}>
          <select
            ref={fieldRefs.cityId}
            className={inputClass(fieldErrors.cityId)}
            value={form.cityId}
            onChange={(e) => setForm({ ...form, cityId: e.target.value })}
          >
            <option value="">Select</option>
            {cities.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Address (optional)">
          <input
            className="input"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            placeholder="District, street"
          />
        </FormField>

        <button type="submit" disabled={saving} className="btn-primary w-full">
          {saving ? "Saving…" : "Save profile"}
        </button>
      </form>
    </div>
  );
}
