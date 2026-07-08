import api from "./api";

export const getUsers = () => api.get("/users");
export const getUser = (id) => api.get(`/users/${id}`);
export const setUserEnabled = (id, enabled) => api.put(`/users/${id}?enabled=${enabled}`);
export const deleteUser = (id) => api.delete(`/users/${id}`);
