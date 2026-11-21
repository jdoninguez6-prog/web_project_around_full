
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
  isLoggedIn: boolean;
  children: ReactNode;
}

function ProtectedRoute({
  isLoggedIn,
  children,
}: ProtectedRouteProps) {
  return isLoggedIn ? (
    children
  ) : (
    <Navigate to="/signin" replace />
  );
}

export default ProtectedRoute;
