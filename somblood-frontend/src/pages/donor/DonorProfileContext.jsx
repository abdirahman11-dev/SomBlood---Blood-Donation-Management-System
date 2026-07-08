import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getDonors } from "../../services/donorService";
import { useAuth } from "../../context/AuthContext";

const DonorProfileContext = createContext(null);

export function DonorProfileProvider({ children }) {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // No "/donors/me" endpoint exists yet, so we fetch all and match by userId.
      const { data } = await getDonors();
      const mine = data.find((d) => d.userId === user?.userId);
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
    <DonorProfileContext.Provider value={{ profile, loading, error, refresh }}>
      {children}
    </DonorProfileContext.Provider>
  );
}

export const useDonorProfile = () => useContext(DonorProfileContext);
