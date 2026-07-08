import { createContext, useContext, useEffect, useState } from "react";
import * as authService from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("somblood_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem("somblood_user");
      }
    }
    setLoading(false);
  }, []);

  const persist = (data) => {
    const userData = {
      userId: data.userId,
      fullName: data.fullName,
      email: data.email,
      role: data.role,
      enabled: data.enabled,
    };
    localStorage.setItem("somblood_token", data.token);
    localStorage.setItem("somblood_user", JSON.stringify(userData));
    setUser(userData);
    return userData;
  };

  const login = async (email, password) => {
    const { data } = await authService.login(email, password);
    return persist(data);
  };

  const register = async (fullName, email, password, role) => {
    const { data } = await authService.register(fullName, email, password, role);
    return persist(data);
  };

  const logout = () => {
    localStorage.removeItem("somblood_token");
    localStorage.removeItem("somblood_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
