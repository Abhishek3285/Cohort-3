import { Navigate, Outlet } from "react-router";

const PublicRoute = () => {
  const currentUser = localStorage.getItem("currentUser");
  if (currentUser) {
    return <Navigate to={"/main"} replace />;
  }
  return <Outlet />;
};

export default PublicRoute;
