import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";

const dashboardPath = {
  ROLE_ADMIN: "/admin",
  ROLE_DONOR: "/donor",
  ROLE_HOSPITAL: "/hospital",
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/"><Logo /></Link>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="/#how-it-works" className="text-sm font-medium text-ink-600 hover:text-pulse-600">How it works</a>
          <a href="/#emergencies" className="text-sm font-medium text-ink-600 hover:text-pulse-600">Live requests</a>
          <a href="/#impact" className="text-sm font-medium text-ink-600 hover:text-pulse-600">Impact</a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <button onClick={() => navigate(dashboardPath[user.role] ?? "/")} className="btn-ghost">
                {user.fullName?.split(" ")[0]}'s dashboard
              </button>
              <button onClick={() => { logout(); navigate("/"); }} className="btn-secondary">Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">Log in</Link>
              <Link to="/register" className="btn-primary">Become a donor</Link>
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink-100 bg-canvas px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <a href="/#how-it-works" onClick={() => setOpen(false)} className="text-sm font-medium text-ink-600">How it works</a>
            <a href="/#emergencies" onClick={() => setOpen(false)} className="text-sm font-medium text-ink-600">Live requests</a>
            {user ? (
              <>
                <button onClick={() => navigate(dashboardPath[user.role] ?? "/")} className="btn-secondary w-full">Dashboard</button>
                <button onClick={() => { logout(); navigate("/"); }} className="btn-ghost w-full">Log out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary w-full text-center">Log in</Link>
                <Link to="/register" className="btn-primary w-full">Become a donor</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
