import React from "react";
import { NavLink } from "react-router-dom";
import { FaTachometerAlt, FaProjectDiagram, FaTasks } from "react-icons/fa";

export default function Sidebar({ isOpen }) {
  return (
    <div
      className={`bg-dark text-white vh-100 p-3 position-fixed shadow ${
        isOpen ? "d-block" : "d-none d-lg-block"
      }`}
      style={{ width: "220px", transition: "all 0.3s" }}
    >
      {/* Logo / Title */}
      <div className="mb-4 d-flex align-items-center">
        <FaProjectDiagram size={28} className="me-2 text-warning" />
        <h4 className="mb-0">PMS</h4>
      </div>

      {/* Nav links */}
      <nav className="nav flex-column">
        <NavLink
          to="/"
          className="nav-link text-white mb-2 d-flex align-items-center"
        >
          <FaTachometerAlt className="me-2" /> Dashboard
        </NavLink>

        <NavLink
          to="/projects"
          className="nav-link text-white mb-2 d-flex align-items-center"
        >
          <FaProjectDiagram className="me-2" /> Projects
        </NavLink>

        <NavLink
          to="/tasks"
          className="nav-link text-white mb-2 d-flex align-items-center"
        >
          <FaTasks className="me-2" /> Tasks
        </NavLink>
      </nav>
    </div>
  );
}
