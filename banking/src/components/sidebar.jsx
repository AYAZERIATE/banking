import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaWallet,
  FaCreditCard,
  FaExchangeAlt,
  FaCog,
  FaSignOutAlt
} from "react-icons/fa";
import "../styles/sidebar.css";
import { clearToken, logout } from "../api/auth";

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      await logout();
    } catch {}
    clearToken();
    navigate("/");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>BankApp</h2>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <FaHome className="nav-icon" />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/accounts" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <FaWallet className="nav-icon" />
          <span>Accounts</span>
        </NavLink>

        <NavLink to="/cards" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <FaCreditCard className="nav-icon" />
          <span>Cards</span>
        </NavLink>

        <NavLink to="/transactions" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <FaExchangeAlt className="nav-icon" />
          <span>Transactions</span>
        </NavLink>

        <NavLink to="/settings" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          <FaCog className="nav-icon" />
          <span>Settings</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <a href="/" onClick={handleLogout} className="nav-link logout">
          <FaSignOutAlt className="nav-icon" />
          <span>Logout</span>
        </a>
      </div>
    </aside>
  );
}

