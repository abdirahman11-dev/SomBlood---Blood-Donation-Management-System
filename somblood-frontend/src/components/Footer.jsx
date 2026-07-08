import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-ink-300">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm text-ink-400">
              A national network matching voluntary blood donors with hospitals
              across Somalia, built to close the gap when every minute counts.
            </p>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-500">For donors</p>
            <ul className="space-y-2 text-sm">
              <li><a href="/register" className="hover:text-pulse-400">Register to donate</a></li>
              <li><a href="/#how-it-works" className="hover:text-pulse-400">How eligibility works</a></li>
              <li><a href="/login" className="hover:text-pulse-400">Check your dashboard</a></li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink-500">For hospitals</p>
            <ul className="space-y-2 text-sm">
              <li><a href="/register" className="hover:text-pulse-400">Register your hospital</a></li>
              <li><a href="/#emergencies" className="hover:text-pulse-400">Post an emergency request</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-ink-800 pt-6 text-xs text-ink-500 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} SomBlood. Built for Somalia's hospitals and donors.</p>
          <p>Mogadishu · Hargeisa · Garowe · Bosaso · Baidoa · Kismayo · Beledweyne</p>
        </div>
      </div>
    </footer>
  );
}
