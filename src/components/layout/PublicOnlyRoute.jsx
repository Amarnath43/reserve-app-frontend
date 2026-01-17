import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const PublicOnlyRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  // If logged in, redirect based on role
  if (user) {
    return user.role === "ADMIN"
      ? <Navigate to="/admin" replace />
      : <Navigate to="/book" replace />;
  }

  // Not logged in → allow access
  return <Outlet />;
};

export default PublicOnlyRoute;
