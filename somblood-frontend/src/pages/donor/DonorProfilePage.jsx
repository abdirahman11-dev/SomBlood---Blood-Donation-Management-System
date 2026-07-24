import { useEffect, useState, useRef } from "react";
import { UserCircle } from "lucide-react";
import { useDonorProfile } from "./DonorProfileContext";
import { createDonorProfile, updateDonor } from "../../services/donorService";
import { getCities, getBloodTypes } from "../../services/lookupService";
import Loader from "../../components/Loader";
import ErrorBanner from "../../components/ErrorBanner";
import FormField, { inputClass } from "../../components/FormField";
import { validate, rules } from "../../utils/validators";

export default function DonorProfilePage() {
  const { profile, loading, error: profileError, refresh } = useDonorProfile();
  const [cities, setCities] = useState([]);
  const [bloodTypes, setBloodTypes] = useState([]);
  const [lookupError, setLookupError] = useState(null);
  const [form, setForm] = useState({
    bloodTypeId: "",
    cityId: "",
    phone: "",
    gender: "MALE",
    dateOfBirth: "",
    address: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [submitError, setSubmitError] = useState(null);

  const fieldRefs = {
    bloodTypeId: useRef(null),
    cityId: useRef(null),
    phone: useRef(null),
    dateOfBirth: useRef(null),
  };

  const loadLookups = () => {
    setLookupError(null);
    Promise.all([getCities(), getBloodTypes()])
      .then(([c, b]) => {
        setCities(c.data);
        setBloodTypes(b.data);
      })
      .catch(setLookupError);
  };

  useEffect(loadLookups, []);

  useEffect(() => {
    if (profile) {
      setForm({
        bloodTypeId:
          bloodTypes.find((b) => b.type === profile.bloodType)?.id ?? "",
        cityId: cities.find((c) => c.name === profile.city)?.id ?? "",
        phone: profile.phone ?? "",
        gender: profile.gender ?? "MALE",
        dateOfBirth: profile.dateOfBirth ?? "",
        address: profile.address ?? "",
      });
    }
  }, [profile, cities, bloodTypes]);

  if (loading) return <Loader full />;
  if (profileError)
    return <ErrorBanner error={profileError} onRetry={refresh} />;

  const validationSchema = {
    bloodTypeId: [rules.required("Blood type")],
    cityId: [rules.required("City")],
    phone: [rules.required("Phone number"), rules.phone("Phone number")],
    dateOfBirth: [
      rules.required("Date of birth"),
      rules.pastDate("Date of birth"),
    ],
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
    const payload = {
      ...form,
      bloodTypeId: Number(form.bloodTypeId),
      cityId: Number(form.cityId),
    };
    try {
      if (profile) {
        await updateDonor(profile.id, payload);
      } else {
        await createDonorProfile(payload);
      }
      await refresh();
      setMessage("Profile saved.");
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
          <UserCircle size={20} />
        </span>
        <div>
          <h1 className="text-lg font-semibold text-ink-900">
            {profile ? "Edit your profile" : "Complete your profile"}
          </h1>
          <p className="text-sm text-ink-500">
            Accurate details help hospitals match you faster.
          </p>
        </div>
      </div>

      {lookupError && <ErrorBanner error={lookupError} onRetry={loadLookups} />}

      <form onSubmit={handleSubmit} className="card mt-4 space-y-4" noValidate>
        {message && (
          <p className="rounded-xl bg-ink-50 px-4 py-2.5 text-sm text-ink-700">
            {message}
          </p>
        )}
        {submitError && <ErrorBanner error={submitError} />}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="Blood type" error={fieldErrors.bloodTypeId}>
            <select
              ref={fieldRefs.bloodTypeId}
              className={inputClass(fieldErrors.bloodTypeId)}
              value={form.bloodTypeId}
              onChange={(e) =>
                setForm({ ...form, bloodTypeId: e.target.value })
              }
            >
              <option value="">Select</option>
              {bloodTypes.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.type}
                </option>
              ))}
            </select>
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
        </div>

        <FormField label="Phone number" error={fieldErrors.phone}>
          <input
            ref={fieldRefs.phone}
            className={inputClass(fieldErrors.phone)}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+252 6xx xxx xxx"
          />
        </FormField>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="Gender">
            <select
              className="input"
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
            >
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
            </select>
          </FormField>

          <FormField label="Date of birth" error={fieldErrors.dateOfBirth}>
            <input
              ref={fieldRefs.dateOfBirth}
              type="date"
              className={inputClass(fieldErrors.dateOfBirth)}
              value={form.dateOfBirth}
              onChange={(e) =>
                setForm({ ...form, dateOfBirth: e.target.value })
              }
            />
          </FormField>
        </div>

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
