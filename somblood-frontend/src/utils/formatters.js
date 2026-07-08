export const formatDate = (dateStr) => {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const formatDateTime = (dateStr) => {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const daysUntilEligible = (lastDonationDate) => {
  if (!lastDonationDate) return 0;
  const next = new Date(lastDonationDate);
  next.setDate(next.getDate() + 90);
  const diff = Math.ceil((next - new Date()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
};
