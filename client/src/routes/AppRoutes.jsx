import { lazy, useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "../Layout/Layout";
import NotFoundPage from "../pages/NotFoundPage";
import useUserAPI from "../apis/userService";
import { useSelector } from "react-redux";
import ResumeLoader from "../components/helpers/ResumeLoader";

const HomePage = lazy(() => import("../pages/Home"));
const AuthPage = lazy(() => import("../pages/Auth"));
const DashboardPage = lazy(() => import("../pages/Dashboard"));
const PreviewPage = lazy(() => import("../pages/Preview"));
const ResumeBuilderPage = lazy(() => import("../pages/ResumeBuilder"));

function AppRoutes() {
  const { getUserData } = useUserAPI();
  const { user, loading } = useSelector((state) => state.auth);
  useEffect(() => {
    getUserData();
  }, []);

  if (loading) {
    return <ResumeLoader />;
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/auth"
        element={user ? <Navigate to="/app" replace /> : <AuthPage />}
      />
      <Route
        path="app"
        element={
          user ? <Layout /> : <Navigate to="/auth?state=login" replace />
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="builder/:id" element={<ResumeBuilderPage />} />
      </Route>
      <Route
        path="/preview/:id"
        element={
          user ? <PreviewPage /> : <Navigate to="/auth?state=login" replace />
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;
