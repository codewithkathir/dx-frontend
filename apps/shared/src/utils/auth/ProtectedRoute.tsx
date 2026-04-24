import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "@src/store/hooks";

interface ProtectedRouteProps {
  allowedRole?: string | number;
  redirectTo?: string;
}

export default function ProtectedRoute({
  allowedRole,
  redirectTo = "/admin",
}: ProtectedRouteProps) {
  const user = useAppSelector((state) => state.auth.user);

  // // 🟡 Redux still initializing (optional but safe)
  // if (user === undefined) {
  //   return null; // or loader
  // }

  // // ❌ Not logged in
  // if (!user) {
  //   return <Navigate to={redirectTo} replace />;
  // }

  // // ❌ Role mismatch
  // if (allowedRole && user.role !== allowedRole) {
  //   return <Navigate to="/unauthorized" replace />;
  // }

  // ✅ Authorized
  return <Outlet />;
}
