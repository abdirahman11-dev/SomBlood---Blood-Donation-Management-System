import Sidebar from "../components/Sidebar";

export default function DashboardLayout({ items, title, subtitle, children }) {
  return (
    <div className="flex bg-canvas">
      <Sidebar items={items} />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl px-8 py-10">
          {(title || subtitle) && (
            <div className="mb-8">
              {title && <h1 className="text-2xl font-semibold text-ink-900">{title}</h1>}
              {subtitle && <p className="mt-1 text-sm text-ink-500">{subtitle}</p>}
            </div>
          )}
          {children}
        </div>
      </main>
    </div>
  );
}
