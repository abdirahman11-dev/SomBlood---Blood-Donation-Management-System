import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HeartPulse } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import ErrorBanner from "../components/ErrorBanner";
import FormField, { inputClass } from "../components/FormField";
import { validate, rules } from "../utils/validators";

const dashboardPath = {
  ROLE_ADMIN: "/admin",
  ROLE_DONOR: "/donor",
  ROLE_HOSPITAL: "/hospital",
};

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fieldRefs = { email: useRef(null), password: useRef(null) };

  const validationSchema = {
    email: [rules.required("Email"), rules.email("Email")],
    password: [rules.required("Password")],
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
      const user = await login(form.email, form.password);
      navigate(dashboardPath[user.role] ?? "/");
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-73px)] items-center justify-center bg-canvas px-6 py-16">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-pulse-50 text-pulse-500">
            <HeartPulse size={22} />
          </span>
          <h1 className="mt-4 text-2xl font-semibold text-ink-900">Welcome back</h1>
          <p className="mt-1 text-sm text-ink-500">Log in to your SomBlood dashboard.</p>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-4" noValidate>
          {error && <ErrorBanner error={error} />}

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
              placeholder="••••••••"
            />
          </FormField>

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Logging in…" : "Log in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-500">
          New here?{" "}
          <Link to="/register" className="font-semibold text-pulse-600 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
