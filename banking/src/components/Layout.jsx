import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./sidebar";
import Footer from "./footer";
import "../styles/layout.css";
export default function Layout() {
  const location = useLocation();
  
  const hideLayout = location.pathname === "/" || location.pathname === "/forget";

  if (hideLayout) {
    return <Outlet />;
  }

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Outlet />
        <Footer />
      </main>
    </div>
  );
}