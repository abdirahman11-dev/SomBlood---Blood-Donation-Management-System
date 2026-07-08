import api from "./api";

export const createBloodRequest = (payload) => api.post("/requests", payload);
export const getAllRequests = () => api.get("/requests");
export const getOpenRequests = () => api.get("/requests/open");
export const updateBloodRequest = (id, payload) => api.put(`/requests/${id}`, payload);
export const closeBloodRequest = (id) => api.patch(`/requests/${id}/close`);
export const deleteBloodRequest = (id) => api.delete(`/requests/${id}`);
