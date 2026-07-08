import { useEffect, useState, useRef } from "react";
import { Plus } from "lucide-react";
import {
  getCities,
  createCity,
  deleteCity,
  getBloodTypes,
  createBloodType,
  deleteBloodType,
} from "../../services/lookupService";
import Loader from "../../components/Loader";
import ErrorBanner from "../../components/ErrorBanner";
import { rules } from "../../utils/validators";

export default function AdminLookupsPage() {
  const [cities, setCities] = useState([]);
  const [bloodTypes, setBloodTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);

  const [newCity, setNewCity] = useState("");
  const [cityError, setCityError] = useState("");
  const cityInputRef = useRef(null);

  const [newType, setNewType] = useState("");
  const [typeError, setTypeError] = useState("");
  const typeInputRef = useRef(null);

  const load = () => {
    setLoading(true);
    setError(null);
    Promise.all([getCities(), getBloodTypes()])
      .then(([c, b]) => {
        setCities(c.data);
        setBloodTypes(b.data);
      })
      .catch(setError)
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  if (loading) return <Loader full />;
  if (error) return <ErrorBanner error={error} onRetry={load} />;

  const addCity = async (e) => {
    e.preventDefault();
    setActionError(null);
    const value = newCity.trim();
    if (!value) {
      setCityError("City name is required");
      cityInputRef.current?.focus();
      return;
    }
    const lettersError = rules.lettersOnly("City name")(value);
    if (lettersError) {
      setCityError(lettersError);
      cityInputRef.current?.focus();
      return;
    }
    setCityError("");
    try {
      await createCity(value);
      setNewCity("");
      load();
    } catch (err) {
      setActionError(err);
    }
  };

  const addType = async (e) => {
    e.preventDefault();
    setActionError(null);
    const value = newType.trim().toUpperCase();
    if (!value) {
      setTypeError("Blood type is required");
      typeInputRef.current?.focus();
      return;
    }
    if (!/^(A|B|AB|O)[+-]$/.test(value)) {
      setTypeError("Use a valid format, e.g. A+, O-, AB+");
      typeInputRef.current?.focus();
      return;
    }
    setTypeError("");
    try {
      await createBloodType(value);
      setNewType("");
      load();
    } catch (err) {
      setActionError(err);
    }
  };

  return (
    <div className="space-y-5">
      {actionError && <ErrorBanner error={actionError} />}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="card">
          <p className="mb-4 text-sm font-semibold text-ink-800">Cities</p>
          <form onSubmit={addCity} className="mb-1 flex gap-2" noValidate>
            <input
              ref={cityInputRef}
              className={`input ${cityError ? "border-pulse-400 ring-2 ring-pulse-100" : ""}`}
              placeholder="Add a city…"
              value={newCity}
              onChange={(e) => {
                setNewCity(e.target.value);
                setCityError("");
              }}
            />
            <button className="btn-primary shrink-0">
              <Plus size={16} />
            </button>
          </form>
          {cityError && (
            <p className="mb-3 text-xs font-medium text-pulse-600">
              {cityError}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            {cities.map((c) => (
              <span
                key={c.id}
                className="group flex items-center gap-2 rounded-full bg-ink-50 px-3 py-1.5 text-sm text-ink-700"
              >
                {c.name}
                <button
                  onClick={() =>
                    deleteCity(c.id).then(load).catch(setActionError)
                  }
                  className="text-ink-300 hover:text-pulse-500"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="card">
          <p className="mb-4 text-sm font-semibold text-ink-800">Blood types</p>
          <form onSubmit={addType} className="mb-1 flex gap-2" noValidate>
            <input
              ref={typeInputRef}
              className={`input ${typeError ? "border-pulse-400 ring-2 ring-pulse-100" : ""}`}
              placeholder="e.g. O+"
              value={newType}
              onChange={(e) => {
                setNewType(e.target.value);
                setTypeError("");
              }}
            />
            <button className="btn-primary shrink-0">
              <Plus size={16} />
            </button>
          </form>
          {typeError && (
            <p className="mb-3 text-xs font-medium text-pulse-600">
              {typeError}
            </p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            {bloodTypes.map((b) => (
              <span
                key={b.id}
                className="group flex items-center gap-2 rounded-full bg-pulse-50 px-3 py-1.5 font-mono text-sm text-pulse-600"
              >
                {b.type}
                <button
                  onClick={() =>
                    deleteBloodType(b.id).then(load).catch(setActionError)
                  }
                  className="text-pulse-300 hover:text-pulse-600"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
