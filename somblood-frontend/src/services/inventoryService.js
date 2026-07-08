import api from "./api";

export const upsertInventory = (payload) => api.post("/inventory", payload);
export const getInventoryByHospital = (hospitalId) => api.get(`/inventory/hospital/${hospitalId}`);
