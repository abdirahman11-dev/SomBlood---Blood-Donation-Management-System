import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getHospitals } from "../../services/hospitalService";
import { useAuth } from "../../context/AuthContext";

const HospitalProfileContext = createContext(null);

export function HospitalProfileProvider({ children }) {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await getHospitals();
      const mine = data.find((h) => h.userId === user?.userId);
      setProfile(mine ?? null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) refresh();
  }, [user, refresh]);

  return (
    <HospitalProfileContext.Provider value={{ profile, loading, error, refresh }}>
      {children}
    </HospitalProfileContext.Provider>
  );
}

export const useHospitalProfile = () => useContext(HospitalProfileContext);
