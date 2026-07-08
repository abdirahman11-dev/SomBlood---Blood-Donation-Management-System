import api from "./api";

export const getCities = () => api.get("/cities");
export const createCity = (name) => api.post("/cities", { name });
export const deleteCity = (id) => api.delete(`/cities/${id}`);

export const getBloodTypes = () => api.get("/blood-types");
export const createBloodType = (type) => api.post("/blood-types", { type });
export const deleteBloodType = (id) => api.delete(`/blood-types/${id}`);
