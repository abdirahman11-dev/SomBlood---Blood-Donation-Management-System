import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "./Loader";
import PendingApproval from "./PendingApproval";

export default function ProtectedRoute({ roles, children }) {
  const { user, loading } = useAuth();

  if (loading) return <Loader full />;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/not-found" replace />;

  // Admins are always enabled; donors/hospitals start disabled until approved.
  // Their token won't authenticate against the API anyway (JwtAuthenticationFilter
  // rejects disabled accounts), so gate the UI here too for a clean message
  // instead of a confusing burst of failed requests.
  if (user.enabled === false) return <PendingApproval />;

  return children;
}
