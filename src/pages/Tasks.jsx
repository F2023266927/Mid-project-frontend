import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import API, { getUsers } from "../api";
import { Modal, Button } from "react-bootstrap";
import { FaPlus, FaEdit, FaTrash, FaUsers, FaProjectDiagram } from "react-icons/fa";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "To Do",
    assignedTo: [],
    project: "",
  });
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Fetch tasks, users, projects
  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  const fetchUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  const fetchProjects = async () => {
    const res = await API.get("/projects");
    setProjects(res.data);
  };

  useEffect(() => {
    fetchTasks();
    fetchUsers();
    fetchProjects();
  }, []);

  const handleSubmit = async () => {
    try {
      if (editId) {
        await API.put(`/tasks/${editId}`, form);
      } else {
        await API.post("/tasks", form);
      }
      setForm({ title: "", description: "", status: "To Do", assignedTo: [], project: "" });
      setEditId(null);
      setShowModal(false);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (task) => {
    setEditId(task._id);
    setForm({
      title: task.title,
      description: task.description,
      status: task.status,
      assignedTo: task.assignedTo?.map((u) => u._id) || [],
      project: task.project?._id || "",
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    }
  };

  // Helper: status badge color
  const getStatusBadge = (status) => {
    switch (status) {
      case "To Do":
        return "secondary";
      case "In Progress":
        return "warning";
      case "Completed":
        return "success";
      default:
        return "light";
    }
  };

  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Tasks</h2>
        <Button variant="primary" onClick={() => setShowModal(true)}>
          <FaPlus /> Add Task
        </Button>
      </div>

      {/* Tasks Table */}
      <div className="table-responsive shadow rounded">
        <table className="table table-hover align-middle bg-white">
          <thead className="table-dark">
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Project</th>
              <th>Status</th>
              <th>Assigned To</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((t) => (
              <tr key={t._id}>
                <td>{t.title}</td>
                <td>{t.description}</td>
                <td>
                  <FaProjectDiagram className="me-1" />
                  {t.project?.name}
                </td>
                <td>
                  <span className={`badge bg-${getStatusBadge(t.status)}`}>{t.status}</span>
                </td>
                <td>
                  {t.assignedTo?.map((u) => (
                    <span key={u._id} className="badge bg-secondary me-1">
                      <FaUsers className="me-1" />
                      {u.name}
                    </span>
                  ))}
                </td>
                <td>
                  <Button size="sm" variant="warning" className="me-2" onClick={() => handleEdit(t)}>
                    <FaEdit />
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => handleDelete(t._id)}>
                    <FaTrash />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Task Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editId ? "Edit Task" : "Add Task"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <input
            className="form-control mb-2"
            placeholder="Task Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <textarea
            className="form-control mb-2"
            placeholder="Task Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <select
            className="form-select mb-2"
            value={form.project}
            onChange={(e) => setForm({ ...form, project: e.target.value })}
          >
            <option value="">Select Project</option>
            {projects.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name}
              </option>
            ))}
          </select>

          <select
            className="form-select mb-2"
            multiple
            value={form.assignedTo}
            onChange={(e) =>
              setForm({
                ...form,
                assignedTo: Array.from(e.target.selectedOptions, (option) => option.value),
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

          <select
            className="form-select mt-2"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option>To Do</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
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
