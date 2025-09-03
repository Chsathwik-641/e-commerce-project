import { Outlet, Navigate } from "react-router-dom";

export const ProtecedRoutes = () => {
  const isLogged = localStorage.getItem("isLoggedIn");

  if (!isLogged) return <Navigate to="/" />;

  return <Outlet />;
};
