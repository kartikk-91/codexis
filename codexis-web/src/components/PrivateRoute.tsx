// src/components/PrivateRoute.tsx
import { Navigate } from "react-router-dom";
import type { JSX } from "react";
import { useAuth } from "../hooks/useAuth";


const PrivateRoute = ({ children }: { children: JSX.Element }) => {
  const { accessToken } = useAuth();
  return accessToken ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;
