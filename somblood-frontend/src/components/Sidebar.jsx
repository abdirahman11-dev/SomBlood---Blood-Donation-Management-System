import { useEffect, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";

export default function Sidebar({ items, open = false, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const asideRef = useRef(null);

  // Close on Escape, close on outside click (mobile/tablet drawer only)
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => e.key === "Escape" && onClose?.();
    const handleClick = (e) => {
      if (asideRef.current && !asideRef.current.contains(e.target)) onClose?.();
    };
    document.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClick);
    };
  }, [open, onClose]);

  return (
    <>
      {/* Dark overlay behind the drawer on mobile/tablet */}
      <div
        className={`fixed inset-0 z-40 bg-ink-900/50 backdrop-blur-[1px] transition-opacity lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
      />

      <aside
        ref={asideRef}
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-72 max-w-[85vw] shrink-0 flex-col border-r border-ink-100 bg-white transition-transform duration-300 ease-out
          lg:sticky lg:top-0 lg:z-0 lg:w-64 lg:max-w-none lg:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <Logo />
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => onClose?.()}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-pulse-50 text-pulse-600"
                    : "text-ink-600 hover:bg-ink-50 hover:text-ink-900"
                }`
              }
            >
              <item.icon size={18} className="shrink-0" />
              <span className="truncate">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-ink-100 p-4">
          <div className="mb-3 flex items-center gap-3 rounded-xl bg-ink-50 px-3 py-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pulse-500 text-sm font-semibold text-white">
              {user?.fullName?.[0]?.toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink-800">{user?.fullName}</p>
              <p className="truncate text-xs text-ink-400">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={() => { logout(); navigate("/"); }}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-ink-500 transition hover:bg-ink-50 hover:text-pulse-600"
          >
            <LogOut size={16} /> Log out
          </button>
        </div>
      </aside>
    </>
  );
}
