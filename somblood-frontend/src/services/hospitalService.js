import api from "./api";

export const createHospitalProfile = (payload) => api.post("/hospitals", payload);
export const getHospitals = () => api.get("/hospitals");
export const getHospital = (id) => api.get(`/hospitals/${id}`);
export const updateHospital = (id, payload) => api.put(`/hospitals/${id}`, payload);
export const deleteHospital = (id) => api.delete(`/hospitals/${id}`);
