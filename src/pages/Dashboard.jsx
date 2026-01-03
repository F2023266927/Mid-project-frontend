import React, { useContext, useState, useEffect } from "react";
import Layout from "../components/Layout";
import API from "../api";
import { AuthContext } from "../context/AuthContext";
import {
  FaProjectDiagram,
  FaTasks,
  FaCheckCircle,
  FaSpinner,
  FaClipboardList,
} from "react-icons/fa";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const projectsRes = await API.get("/projects");
      setProjects(projectsRes.data);

      const tasksRes = await API.get("/tasks");
      setTasks(tasksRes.data);
    };
    fetchData();
  }, []);

  const todoTasks = tasks.filter((t) => t.status === "To Do").length;
  const inProgressTasks = tasks.filter((t) => t.status === "In Progress").length;
  const completedTasks = tasks.filter((t) => t.status === "Completed").length;

  const stats = [
    {
      title: "Projects",
      count: projects.length,
      icon: <FaProjectDiagram size={30} />,
      color: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
    },
    {
      title: "Tasks",
      count: tasks.length,
      icon: <FaClipboardList size={30} />,
      color: "linear-gradient(135deg, #ff416c 0%, #ff4b2b 100%)",
    },
    {
      title: "To Do",
      count: todoTasks,
      icon: <FaTasks size={30} />,
      color: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
    },
    {
      title: "In Progress",
      count: inProgressTasks,
      icon: <FaSpinner size={30} />,
      color: "linear-gradient(135deg, #f7971e 0%, #ffd200 100%)",
    },
    {
      title: "Completed",
      count: completedTasks,
      icon: <FaCheckCircle size={30} />,
      color: "linear-gradient(135deg, #56ab2f 0%, #a8e063 100%)",
    },
  ];

  return (
    <Layout>
      {/* Welcome Section */}
      <div className="mb-4 text-center text-md-start">
        <h2 className="fw-bold mb-1">Welcome, {user.name}!</h2>
        <p className="text-muted">Here's a summary of your projects and tasks.</p>
      </div>

      {/* Stats Cards */}
      <div className="row g-4">
        {stats.map((stat, index) => (
          <div key={index} className="col-12 col-sm-6 col-md-4 col-xl-3">
            <div
              className="card text-white shadow-lg h-100"
              style={{
                background: stat.color,
                borderRadius: "12px",
                transition: "transform 0.3s",
              }}
            >
              <div className="card-body d-flex align-items-center">
                <div className="me-3">{stat.icon}</div>
                <div>
                  <h6 className="card-title mb-1">{stat.title}</h6>
                  <h3 className="card-text fw-bold">{stat.count}</h3>
                </div>
              </div>
              <style jsx>{`
                .card:hover {
                  transform: translateY(-5px);
                }
              `}</style>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Projects Table */}
      <div className="mt-5">
        <h4 className="mb-3">Recent Projects</h4>
        <div className="table-responsive shadow-sm rounded">
          <table className="table table-hover align-middle bg-white">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Manager</th>
                <th>Team Members</th>
              </tr>
            </thead>
            <tbody>
              {projects.slice(0, 5).map((p) => (
                <tr key={p._id}>
                  <td>{p.name}</td>
                  <td>{p.description}</td>
                  <td>{p.manager?.name}</td>
                  <td>
                    {p.team?.map((u) => (
                      <span
                        key={u._id}
                        className="badge rounded-pill bg-secondary me-1"
                      >
                        {u.name}
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
