import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {open && <div className="overlay" onClick={onClose} />}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="brand">✔ TaskTracker</div>
        <nav className="nav">
          <NavLink to="/dashboard" onClick={onClose}>
            📊 Dashboard
          </NavLink>
          <NavLink to="/tasks" onClick={onClose}>
            📝 My Tasks
          </NavLink>
        </nav>
        <div className="sidebar-footer">
          <div className="user-box">
            <div className="avatar">{user?.name?.[0]?.toUpperCase()}</div>
            <div>
              <div className="user-name">{user?.name}</div>
              <div className="user-email">{user?.email}</div>
            </div>
          </div>
          <button className="btn btn-outline btn-block" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
