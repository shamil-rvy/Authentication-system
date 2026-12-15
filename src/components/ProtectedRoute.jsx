import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import UserSkeleton from "./UserSkeleton";
// Only let signed-in users open pages inside this route.
export default function ProtectedRoute() {
  const { user, isLoading } = useAuth();
  if (isLoading) return <UserSkeleton />;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
