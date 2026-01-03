import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { FaBars, FaSignOutAlt, FaUserCircle } from "react-icons/fa";

export default function Navbar({ toggleSidebar }) {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4 py-2">
      {/* Sidebar toggle button for mobile */}
      <button
        className="btn btn-outline-secondary me-3 d-lg-none"
        onClick={toggleSidebar}
      >
        <FaBars />
      </button>

      {/* Brand */}
      <span className="navbar-brand fw-bold text-primary">
        Project Management System
      </span>

      {/* User info and logout */}
      <div className="ms-auto d-flex align-items-center">
        <div className="d-flex align-items-center me-3">
          <FaUserCircle size={28} className="me-2 text-secondary" />
          <div className="d-flex flex-column">
            <span className="fw-semibold">{user?.name}</span>
            <small className="text-muted">{user?.role}</small>
          </div>
        </div>
        <button
          className="btn btn-danger d-flex align-items-center"
          onClick={logout}
        >
          <FaSignOutAlt className="me-1" /> Logout
        </button>
      </div>
    </nav>
  );
}
