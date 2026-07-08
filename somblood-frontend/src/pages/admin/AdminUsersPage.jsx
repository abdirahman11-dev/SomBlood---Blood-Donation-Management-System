import { useEffect, useState, useRef } from "react";
import { ShieldPlus } from "lucide-react";
import {
  getUsers,
  setUserEnabled,
  deleteUser,
} from "../../services/userService";
import { createAdmin } from "../../services/authService";
import Loader from "../../components/Loader";
import DataTable from "../../components/DataTable";
import Badge from "../../components/Badge";
import SearchBar from "../../components/SearchBar";
import Modal from "../../components/Modal";
import ConfirmDialog from "../../components/ConfirmDialog";
import ErrorBanner from "../../components/ErrorBanner";
import FormField, { inputClass } from "../../components/FormField";
import { validate, rules } from "../../utils/validators";
import { formatDate } from "../../utils/formatters";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [confirmId, setConfirmId] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminForm, setAdminForm] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const fieldRefs = {
    fullName: useRef(null),
    email: useRef(null),
    password: useRef(null),
  };

  const load = () => {
    setLoading(true);
    setError(null);
    getUsers()
      .then(({ data }) => setUsers(data))
      .catch(setError)
      .finally(() => setLoading(false));
  };
  useEffect(load, []);

  if (loading) return <Loader full />;
  if (error) return <ErrorBanner error={error} onRetry={load} />;

  const filtered = users.filter((u) =>
    `${u.fullName} ${u.email} ${u.role}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const runAction = (promise) => {
    setActionError(null);
    promise.then(load).catch(setActionError);
  };

  const validationSchema = {
    fullName: [rules.required("Full name"), rules.lettersOnly("Full name")],
    email: [rules.required("Email"), rules.email("Email")],
    password: [rules.required("Password"), rules.minLength(6, "Password")],
  };

  const handleCreateAdmin = async (e) => {
    e.preventDefault();
    setSubmitError(null);

    const { errors, firstInvalidField } = validate(adminForm, validationSchema);
    setFieldErrors(errors);
    if (firstInvalidField) {
      fieldRefs[firstInvalidField]?.current?.focus();
      return;
    }

    setSaving(true);
    try {
      await createAdmin(
        adminForm.fullName,
        adminForm.email,
        adminForm.password,
      );
      setAdminModalOpen(false);
      setAdminForm({ fullName: "", email: "", password: "" });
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="max-w-sm flex-1">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search users…"
          />
        </div>
        <button onClick={() => setAdminModalOpen(true)} className="btn-primary">
          <ShieldPlus size={16} /> New admin
        </button>
      </div>

      {actionError && <ErrorBanner error={actionError} />}

      <DataTable
        columns={[
          { key: "fullName", header: "Name" },
          { key: "email", header: "Email" },
          {
            key: "role",
            header: "Role",
            render: (u) => (
              <Badge value="false">{(u.role || "").replace("ROLE_", "")}</Badge>
            ),
          },
          {
            key: "enabled",
            header: "Status",
            render: (u) => (
              <Badge value={u.enabled ? "true" : "false"}>
                {u.enabled ? "Approved" : "Pending"}
              </Badge>
            ),
          },
          {
            key: "createdAt",
            header: "Joined",
            render: (u) => formatDate(u.createdAt),
          },
          {
            key: "actions",
            header: "",
            render: (u) => (
              <div className="flex gap-2">
                {!u.enabled ? (
                  <button
                    onClick={() => runAction(setUserEnabled(u.id, true))}
                    className="btn-ghost text-xs text-green-600"
                  >
                    Approve
                  </button>
                ) : (
                  <button
                    onClick={() => runAction(setUserEnabled(u.id, false))}
                    className="btn-ghost text-xs text-amber-600"
                  >
                    Disable
                  </button>
                )}
                <button
                  onClick={() => setConfirmId(u.id)}
                  className="btn-ghost text-xs text-pulse-600"
                >
                  Delete
                </button>
              </div>
            ),
          },
        ]}
        rows={filtered}
        emptyLabel="No users found."
      />

      <Modal
        open={adminModalOpen}
        onClose={() => {
          setAdminModalOpen(false);
          setFieldErrors({});
        }}
        title="Create a new admin account"
      >
        <form onSubmit={handleCreateAdmin} className="space-y-4" noValidate>
          {submitError && <ErrorBanner error={submitError} />}

          <FormField label="Full name" error={fieldErrors.fullName}>
            <input
              ref={fieldRefs.fullName}
              className={inputClass(fieldErrors.fullName)}
              value={adminForm.fullName}
              onChange={(e) =>
                setAdminForm({ ...adminForm, fullName: e.target.value })
              }
            />
          </FormField>

          <FormField label="Email" error={fieldErrors.email}>
            <input
              ref={fieldRefs.email}
              type="email"
              className={inputClass(fieldErrors.email)}
              value={adminForm.email}
              onChange={(e) =>
                setAdminForm({ ...adminForm, email: e.target.value })
              }
            />
          </FormField>

          <FormField label="Password" error={fieldErrors.password}>
            <input
              ref={fieldRefs.password}
              type="password"
              className={inputClass(fieldErrors.password)}
              value={adminForm.password}
              onChange={(e) =>
                setAdminForm({ ...adminForm, password: e.target.value })
              }
            />
          </FormField>

          <p className="text-xs text-ink-400">
            This account is enabled immediately — no approval step.
          </p>
          <button
            type="submit"
            disabled={saving}
            className="btn-primary w-full"
          >
            {saving ? "Creating…" : "Create admin"}
          </button>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!confirmId}
        onClose={() => setConfirmId(null)}
        onConfirm={() => runAction(deleteUser(confirmId))}
        title="Delete this user?"
        message="This permanently removes their account. This can't be undone."
        confirmLabel="Delete"
      />
    </div>
  );
}
