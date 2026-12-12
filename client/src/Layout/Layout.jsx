import { lazy } from "react";
import { Outlet } from "react-router-dom";
import NavLayout from "../components/NavLayout";
import { useSelector } from "react-redux";
import ResumeLoader from "../components/helpers/ResumeLoader";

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
          <NavLayout />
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
