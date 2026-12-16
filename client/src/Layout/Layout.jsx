import { lazy } from "react";
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import ResumeLoader from "../components/helpers/ResumeLoader";
import DashboardNav from "../components/Dashboard/DashboardNav";

const AuthPage = lazy(() => import("../pages/Auth"));

function Layout() {
  const { user, loading } = useSelector((state) => state.auth);

  if (loading) {
    return <ResumeLoader />;
  }
  return (
    <div className="min-h-screen bg-gray-50">
      {user ? (
        <>
          <DashboardNav />
          <Outlet />
        </>
      ) : (
        <>
          <AuthPage />
        </>
      )}
    </div>
  );
}

export default Layout;
