import api from "./api";

export const createDonorProfile = (payload) => api.post("/donors", payload);
export const getDonors = () => api.get("/donors");
export const getDonor = (id) => api.get(`/donors/${id}`);
export const updateDonor = (id, payload) => api.put(`/donors/${id}`, payload);
export const deleteDonor = (id) => api.delete(`/donors/${id}`);
export const getDonorsByCity = (city) => api.get(`/donors/city/${city}`);
export const getDonorsByBloodType = (type) => api.get(`/donors/blood/${type}`);
export const getAvailableDonors = () => api.get("/donors/available");
export const setDonorAvailability = (id, available) =>
  api.patch(`/donors/${id}/availability?available=${available}`);
