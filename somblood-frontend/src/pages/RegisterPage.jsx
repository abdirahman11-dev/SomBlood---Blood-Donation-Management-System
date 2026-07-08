import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Droplet, Hospital, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import ErrorBanner from "../components/ErrorBanner";
import FormField, { inputClass } from "../components/FormField";
import { validate, rules } from "../utils/validators";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("DONOR");
  const [form, setForm] = useState({ fullName: "", email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState(null);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const fieldRefs = {
    fullName: useRef(null),
    email: useRef(null),
    password: useRef(null),
  };

  const validationSchema = {
    fullName: [rules.required("Full name"), rules.lettersOnly("Full name")],
    email: [rules.required("Email"), rules.email("Email")],
    password: [rules.required("Password"), rules.minLength(6, "Password")],
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const { errors, firstInvalidField } = validate(form, validationSchema);
    setFieldErrors(errors);
    if (firstInvalidField) {
      fieldRefs[firstInvalidField]?.current?.focus();
      return;
    }

    setLoading(true);
    try {
      await register(form.fullName, form.email, form.password, role);
      setDone(true);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="flex min-h-[calc(100vh-73px)] items-center justify-center bg-canvas px-6 py-16">
        <div className="card max-w-md text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-green-600">
            <ShieldCheck size={22} />
          </span>
          <h1 className="mt-4 text-xl font-semibold text-ink-900">
            Account created
          </h1>
          <p className="mt-2 text-sm text-ink-500">
            An admin needs to approve your {role.toLowerCase()} account before
            you can log in and complete your profile. This usually doesn't take
            long.
          </p>
          <Link to="/login" className="btn-primary mt-6 w-full">
            Go to login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-73px)] items-center justify-center bg-canvas px-6 py-16">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-ink-900">Join SomBlood</h1>
          <p className="mt-1 text-sm text-ink-500">
            Create an account as a donor or a hospital.
          </p>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setRole("DONOR")}
            className={`flex flex-col items-center gap-2 rounded-2xl border p-4 transition ${
              role === "DONOR"
                ? "border-pulse-400 bg-pulse-50"
                : "border-ink-200 bg-white"
            }`}
          >
            <Droplet
              size={20}
              className={role === "DONOR" ? "text-pulse-500" : "text-ink-400"}
            />
            <span className="text-sm font-semibold text-ink-800">
              I'm a donor
            </span>
          </button>
          <button
            type="button"
            onClick={() => setRole("HOSPITAL")}
            className={`flex flex-col items-center gap-2 rounded-2xl border p-4 transition ${
              role === "HOSPITAL"
                ? "border-pulse-400 bg-pulse-50"
                : "border-ink-200 bg-white"
            }`}
          >
            <Hospital
              size={20}
              className={
                role === "HOSPITAL" ? "text-pulse-500" : "text-ink-400"
              }
            />
            <span className="text-sm font-semibold text-ink-800">
              I'm a hospital
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-4" noValidate>
          {error && <ErrorBanner error={error} />}

          <FormField
            label={role === "HOSPITAL" ? "Contact full name" : "Full name"}
            error={fieldErrors.fullName}
          >
            <input
              ref={fieldRefs.fullName}
              className={inputClass(fieldErrors.fullName)}
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder="Amina Yusuf"
            />
          </FormField>

          <FormField label="Email" error={fieldErrors.email}>
            <input
              ref={fieldRefs.email}
              type="email"
              className={inputClass(fieldErrors.email)}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
            />
          </FormField>

          <FormField label="Password" error={fieldErrors.password}>
            <input
              ref={fieldRefs.password}
              type="password"
              className={inputClass(fieldErrors.password)}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="At least 6 characters"
            />
          </FormField>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? "Creating account…" : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-500">
          Already registered?{" "}
          <Link
            to="/login"
            className="font-semibold text-pulse-600 hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
