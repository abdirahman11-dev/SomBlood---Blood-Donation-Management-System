import { useState } from "react";
import { Menu } from "lucide-react";
import Sidebar from "../components/Sidebar";
import Logo from "../components/Logo";

export default function DashboardLayout({ items, title, subtitle, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-canvas lg:flex-row">
      <Sidebar items={items} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile / tablet top bar with hamburger trigger — hidden on desktop where the sidebar is always visible */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-ink-100 bg-canvas/95 px-4 py-3 backdrop-blur-md sm:px-6 lg:hidden">
          <Logo />
          <button
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-ink-600 transition hover:bg-ink-100 active:scale-95"
          >
            <Menu size={22} />
          </button>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto">
          <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
            {(title || subtitle) && (
              <div className="mb-6 sm:mb-8">
                {title && (
                  <h1 className="text-xl font-semibold text-ink-900 sm:text-2xl">{title}</h1>
                )}
                {subtitle && <p className="mt-1 text-sm text-ink-500">{subtitle}</p>}
              </div>
            )}
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
