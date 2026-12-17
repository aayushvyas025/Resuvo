import { Outlet } from "react-router-dom";
import DashboardNav from "../components/Dashboard/DashboardNav";

function Layout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardNav />
      <Outlet />
    </div>
  );
}

export default Layout;
