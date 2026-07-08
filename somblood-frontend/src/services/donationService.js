import api from "./api";

export const recordDonation = (payload) => api.post("/donations", payload);
export const getAllDonations = () => api.get("/donations");
export const getDonationHistory = (donorId) => api.get(`/donations/history/${donorId}`);
