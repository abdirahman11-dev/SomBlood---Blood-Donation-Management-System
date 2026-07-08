import api from "./api";

export const login = (email, password) => api.post("/auth/login", { email, password });

export const register = (fullName, email, password, role) =>
  api.post("/auth/register", { fullName, email, password, role });

export const createAdmin = (fullName, email, password) =>
  api.post("/auth/create-admin", { fullName, email, password });
