import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Droplet, MapPin, ShieldCheck, Siren, Clock } from "lucide-react";
import StatCard from "../../components/StatCard";
import Loader from "../../components/Loader";
import Badge from "../../components/Badge";
import ErrorBanner from "../../components/ErrorBanner";
import PulseDivider from "../../components/PulseDivider";
import { useDonorProfile } from "./DonorProfileContext";
import { setDonorAvailability } from "../../services/donorService";
import { getDonationHistory } from "../../services/donationService";
import { getOpenRequests } from "../../services/requestService";
import { daysUntilEligible, formatDate } from "../../utils/formatters";

export default function DonorOverview() {
  const { profile, loading, error, refresh } = useDonorProfile();
  const [history, setHistory] = useState([]);
  const [matchingRequests, setMatchingRequests] = useState([]);
  const [secondaryError, setSecondaryError] = useState(null);
  const [toggling, setToggling] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setSecondaryError(null);
    getDonationHistory(profile.id).then(({ data }) => setHistory(data)).catch(setSecondaryError);
    getOpenRequests()
      .then(({ data }) => setMatchingRequests(data.filter((r) => r.bloodType === profile.bloodType).slice(0, 3)))
      .catch(setSecondaryError);
  }, [profile]);

  if (loading) return <Loader full />;

  if (error) return <ErrorBanner error={error} onRetry={refresh} />;

  if (!profile) {
    return (
      <div className="card text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-pulse-50 text-pulse-500">
          <Droplet size={22} />
        </span>
        <h2 className="mt-4 text-lg font-semibold text-ink-900">Finish setting up your donor profile</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm text-ink-500">
          We need your blood type, city, and a few details before hospitals can find you.
        </p>
        <Link to="/donor/profile" className="btn-primary mt-6">Complete my profile</Link>
      </div>
    );
  }

  const daysLeft = daysUntilEligible(profile.lastDonationDate);

  const toggleAvailability = async () => {
    setToggling(true);
    try {
      await setDonorAvailability(profile.id, !profile.available);
      await refresh();
    } finally {
      setToggling(false);
    }
  };

  return (
    <div className="space-y-8">
      {secondaryError && <ErrorBanner error={secondaryError} />}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Blood type" value={profile.bloodType} icon={Droplet} />
        <StatCard label="Total donations" value={history.length} icon={ShieldCheck} accent="ink" />
        <StatCard
          label={profile.eligibleToDonate ? "Eligible now" : "Eligible in"}
          value={profile.eligibleToDonate ? "Yes" : `${daysLeft}d`}
          icon={Clock}
          accent="amber"
        />
      </div>

      <div className="card flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-semibold text-ink-800">Availability status</p>
          <p className="mt-1 text-sm text-ink-500">
            {profile.available
              ? "Hospitals can see you as available to donate."
              : "You're marked unavailable — hospitals won't match you right now."}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge value={profile.available ? "true" : "false"}>
            {profile.available ? "Available" : "Unavailable"}
          </Badge>
          <button onClick={toggleAvailability} disabled={toggling} className="btn-secondary">
            {toggling ? "Updating…" : profile.available ? "Mark unavailable" : "Mark available"}
          </button>
        </div>
      </div>

      <PulseDivider className="max-w-xs opacity-60" />

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink-900">Requests matching your blood type</h2>
          <Link to="/donor/requests" className="text-sm font-semibold text-pulse-600 hover:underline">
            View all
          </Link>
        </div>

        {matchingRequests.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ink-200 py-10 text-center">
            <p className="text-sm text-ink-400">No open requests for {profile.bloodType} right now.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {matchingRequests.map((r) => (
              <div key={r.id} className="card">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-ink-500">
                    <MapPin size={13} /> {r.hospitalName}
                  </span>
                  <Badge value={r.urgency} />
                </div>
                <p className="mt-3 font-mono text-2xl font-semibold text-ink-900">{r.unitsNeeded}</p>
                <p className="text-xs text-ink-400">units of {r.bloodType} needed</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {profile.lastDonationDate && (
        <p className="flex items-center gap-2 text-xs text-ink-400">
          <Siren size={13} /> Last donation recorded on {formatDate(profile.lastDonationDate)}.
        </p>
      )}
    </div>
  );
}
