import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Droplet, HeartPulse, MapPin, ShieldCheck, Siren, UserPlus } from "lucide-react";
import PulseDivider from "../components/PulseDivider";
import Badge from "../components/Badge";
import Loader from "../components/Loader";
import { getOpenRequests } from "../services/requestService";
import { formatDateTime } from "../utils/formatters";

export default function LandingPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOpenRequests()
      .then(({ data }) => setRequests(data.slice(0, 5)))
      .catch(() => setRequests([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden bg-canvas">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div className="animate-fadeUp">
            <span className="inline-flex items-center gap-2 rounded-full bg-pulse-50 px-3 py-1 text-xs font-semibold text-pulse-600">
              <HeartPulse size={14} /> Live across 7 Somali cities
            </span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-ink-900 md:text-5xl">
              Somalia's blood shortage
              <br /> has a fix. <span className="text-pulse-500">You.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-500">
              SomBlood connects voluntary donors directly with hospitals, so an
              emergency request in Mogadishu can find a match in minutes, not days.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="btn-primary">
                <UserPlus size={16} /> Become a donor
              </Link>
              <a href="#emergencies" className="btn-secondary">
                <Siren size={16} /> View emergency requests
              </a>
            </div>
          </div>

          {/* Vital-monitor style live card */}
          <div className="relative animate-fadeUp [animation-delay:150ms]">
            <div className="card border-ink-200">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">Network pulse</p>
                <span className="flex items-center gap-1.5 text-xs font-semibold text-pulse-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-pulse-500 animate-blink" /> LIVE
                </span>
              </div>
              <PulseDivider className="mt-4" />
              <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="font-mono text-2xl font-semibold text-ink-900">7</p>
                  <p className="text-xs text-ink-400">Cities covered</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold text-pulse-500">{requests.length || "—"}</p>
                  <p className="text-xs text-ink-400">Open requests now</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-semibold text-ink-900">8</p>
                  <p className="text-xs text-ink-400">Blood types tracked</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl bg-pulse-100 md:-bottom-6 md:-right-6" />
          </div>
        </div>
      </section>

      {/* ---------------- HOW IT WORKS ---------------- */}
      <section id="how-it-works" className="border-t border-ink-100 bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-pulse-500">The process</p>
          <h2 className="mt-2 text-3xl font-semibold text-ink-900">From sign-up to saving a life, three steps.</h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                n: "01",
                icon: UserPlus,
                title: "Register your profile",
                copy: "Tell us your blood type, city, and availability. An admin reviews and approves your account.",
              },
              {
                n: "02",
                icon: MapPin,
                title: "Get matched to requests",
                copy: "Hospitals post urgent or routine needs by blood type. You see requests near you, filtered by eligibility.",
              },
              {
                n: "03",
                icon: ShieldCheck,
                title: "Donate, tracked safely",
                copy: "Every donation is logged, your 90-day eligibility window resets automatically, and hospitals update inventory live.",
              },
            ].map((step) => (
              <div key={step.n} className="relative rounded-2xl border border-ink-100 p-6">
                <span className="font-mono text-sm text-ink-300">{step.n}</span>
                <span className="mt-3 flex h-10 w-10 items-center justify-center rounded-xl bg-pulse-50 text-pulse-500">
                  <step.icon size={20} />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- LIVE EMERGENCY REQUESTS ---------------- */}
      <section id="emergencies" className="bg-ink-900 py-20 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-pulse-400">Right now</p>
              <h2 className="mt-2 text-3xl font-semibold">Open blood requests</h2>
            </div>
            <Siren className="text-pulse-400" />
          </div>

          <div className="mt-10">
            {loading ? (
              <Loader label="Checking hospitals" />
            ) : requests.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-ink-700 py-14 text-center text-sm text-ink-400">
                No open requests right now — the network is stable.
              </p>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {requests.map((r) => (
                  <div key={r.id} className="flex items-center justify-between rounded-2xl border border-ink-700 bg-ink-800 p-5">
                    <div className="flex items-center gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-pulse-500/20 font-mono text-sm font-semibold text-pulse-400">
                        {r.bloodType}
                      </span>
                      <div>
                        <p className="font-medium text-white">{r.hospitalName}</p>
                        <p className="text-xs text-ink-400">{r.unitsNeeded} units needed · {formatDateTime(r.requestDate)}</p>
                      </div>
                    </div>
                    <Badge value={r.urgency} />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-10 text-center">
            <Link to="/register" className="btn-primary">
              <Droplet size={16} /> I can donate — sign me up
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- IMPACT ---------------- */}
      <section id="impact" className="py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-pulse-500">Why it matters</p>
          <h2 className="mt-2 text-3xl font-semibold text-ink-900">One donation. Up to three lives.</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink-500">
            Somalia's hospitals routinely run short on O-negative and emergency-trauma
            units. A single organized network turns scattered goodwill into a
            dependable supply.
          </p>
          <PulseDivider className="mx-auto mt-10 max-w-md" />
        </div>
      </section>
    </>
  );
}
