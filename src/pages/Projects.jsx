import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import API, { getUsers } from "../api";
import { FaPlus, FaEdit, FaTrash, FaUsers, FaUserTie } from "react-icons/fa";
import { Modal, Button } from "react-bootstrap";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", manager: "", team: [] });
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Fetch Projects
  const fetchProjects = async () => {
    const res = await API.get("/projects");
    setProjects(res.data);
  };

  // Fetch Users
  const fetchUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    fetchProjects();
    fetchUsers();
  }, []);

  // Submit form
  const handleSubmit = async () => {
    try {
      if (editId) {
        await API.put(`/projects/${editId}`, form);
      } else {
        await API.post("/projects", form);
      }
      setForm({ name: "", description: "", manager: "", team: [] });
      setEditId(null);
      setShowModal(false);
      fetchProjects();
    } catch (err) {
      console.error(err);
    }
  };

  // Edit project
  const handleEdit = (project) => {
    setEditId(project._id);
    setForm({
      name: project.name,
      description: project.description,
      manager: project.manager?._id || "",
      team: project.team?.map((u) => u._id) || [],
    });
    setShowModal(true);
  };

  // Delete project
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      await API.delete(`/projects/${id}`);
      fetchProjects();
    }
  };

  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Projects</h2>
        <Button variant="primary" onClick={() => setShowModal(true)}>
          <FaPlus /> Add Project
        </Button>
      </div>

      {/* Projects Table */}
      <div className="table-responsive shadow rounded">
        <table className="table table-hover align-middle bg-white">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Manager</th>
              <th>Team</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p._id}>
                <td>{p.name}</td>
                <td>{p.description}</td>
                <td>
                  <FaUserTie className="me-1" />
                  {p.manager?.name}
                </td>
                <td>
                  {p.team?.map((u) => (
                    <span key={u._id} className="badge bg-secondary me-1">
                      <FaUsers className="me-1" />
                      {u.name}
                    </span>
                  ))}
                </td>
                <td>
                  <Button size="sm" variant="warning" className="me-2" onClick={() => handleEdit(p)}>
                    <FaEdit />
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => handleDelete(p._id)}>
                    <FaTrash />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editId ? "Edit Project" : "Add Project"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <input
            className="form-control mb-2"
            placeholder="Project Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <textarea
            className="form-control mb-2"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <select
            className="form-select mb-2"
            value={form.manager}
            onChange={(e) => setForm({ ...form, manager: e.target.value })}
          >
            <option value="">Select Manager</option>
            {users.map((u) => (
              <option key={u._id} value={u._id}>
                {u.name}
              </option>
            ))}
          </select>

          <select
            className="form-select mb-2"
            multiple
            value={form.team}
            onChange={(e) =>
              setForm({
                ...form,
                team: Array.from(e.target.selectedOptions, (option) => option.value),
              })
            }
          >
            {users.map((u) => (
              <option key={u._id} value={u._id}>
                {u.name}
              </option>
            ))}
          </select>
          <small className="text-muted">Hold Ctrl (Cmd on Mac) to select multiple users</small>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            {editId ? "Update" : "Add"}
          </Button>
        </Modal.Footer>
      </Modal>
    </Layout>
  );
}
