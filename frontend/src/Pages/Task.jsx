import { useEffect, useState } from "react";

const INITIAL_FORM = {
  taskId: "",
  projectId: "",
  memberId: "",
  title: "",
  description: "",
  status: "Pending",
  dueDate: "",
};

function Task() {
  // 1. Saved Tasks, Projects, and Team Members-ah browser-la irundhu edukurom
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("local_tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [projects] = useState(() => {
    const saved = localStorage.getItem("local_projects");
    return saved ? JSON.parse(saved) : [];
  });

  const [team] = useState(() => {
    const saved = localStorage.getItem("local_team");
    return saved ? JSON.parse(saved) : [];
  });

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("local_tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData(INITIAL_FORM);
    setEditingId(null);
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (editingId) {
      setTasks(tasks.map((t) => (t.taskId === editingId ? formData : t)));
    } else {
      if (tasks.some((t) => t.taskId === formData.taskId)) {
        setError(`Task ID ${formData.taskId} already exists!`);
        return;
      }
      setTasks([...tasks, formData]);
    }
    resetForm();
  };

  const handleEdit = (task) => {
    setEditingId(task.taskId);
    setFormData(task);
  };

  const handleDelete = (taskId) => {
    if (!window.confirm(`Delete task ${taskId}?`)) return;
    setTasks(tasks.filter((t) => t.taskId !== taskId));
  };

  // ID vachu Project Name & Team Member Name-ah table-la kaata helper functions
  const getProjectName = (id) => {
    const found = projects.find((p) => p.projectId === id);
    return found ? `${found.projectName} (${id})` : id;
  };

  const getMemberName = (id) => {
    const found = team.find((m) => m.memberId === id);
    return found ? `${found.name} - ${found.role}` : id;
  };

  return (
    <div style={{ maxWidth: "1100px", margin: "20px auto", padding: "0 16px", fontFamily: "sans-serif" }}>
      <h2>Assign Task to Project & Team</h2>

      {error && <p style={{ color: "red", background: "#fee2e2", padding: "10px", borderRadius: "6px" }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "10px", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", marginBottom: "24px", background: "#f8fafc", padding: "16px", borderRadius: "8px" }}>
        <input name="taskId" placeholder="Task ID (TSK-101)" value={formData.taskId} onChange={handleChange} disabled={!!editingId} required style={{ padding: "8px" }} />

        {/* Project Select Dropdown */}
        <select name="projectId" value={formData.projectId} onChange={handleChange} required style={{ padding: "8px" }}>
          <option value="">-- Select Project --</option>
          {projects.map((p) => (
            <option key={p.projectId} value={p.projectId}>
              {p.projectName} ({p.projectId})
            </option>
          ))}
        </select>

        {/* Team Member Select Dropdown */}
        <select name="memberId" value={formData.memberId} onChange={handleChange} required style={{ padding: "8px" }}>
          <option value="">-- Assign Team Member --</option>
          {team.map((m) => (
            <option key={m.memberId} value={m.memberId}>
              {m.name} ({m.role})
            </option>
          ))}
        </select>

        <input name="title" placeholder="Task Title" value={formData.title} onChange={handleChange} required style={{ padding: "8px" }} />
        <input name="description" placeholder="Description" value={formData.description} onChange={handleChange} required style={{ padding: "8px" }} />

        <select name="status" value={formData.status} onChange={handleChange} style={{ padding: "8px" }}>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <input type="date" name="dueDate" value={formData.dueDate} onChange={handleChange} required style={{ padding: "8px" }} />

        <div style={{ display: "flex", gap: "8px" }}>
          <button type="submit" style={{ padding: "8px 16px", background: "#16a34a", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}>
            {editingId ? "Update" : "Assign Task"}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} style={{ padding: "8px 12px", background: "#64748b", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
        <thead>
          <tr style={{ background: "#1e293b", color: "#fff" }}>
            <th style={{ padding: "10px" }}>Task ID</th>
            <th style={{ padding: "10px" }}>Project</th>
            <th style={{ padding: "10px" }}>Assigned To (Team)</th>
            <th style={{ padding: "10px" }}>Task Title</th>
            <th style={{ padding: "10px" }}>Description</th>
            <th style={{ padding: "10px" }}>Status</th>
            <th style={{ padding: "10px" }}>Due Date</th>
            <th style={{ padding: "10px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length === 0 ? (
            <tr><td colSpan="8" style={{ padding: "16px", textAlign: "center" }}>No tasks assigned yet.</td></tr>
          ) : (
            tasks.map((task) => (
              <tr key={task.taskId} style={{ borderBottom: "1px solid #e2e8f0" }}>
                <td style={{ padding: "10px", fontWeight: "bold" }}>{task.taskId}</td>
                <td style={{ padding: "10px", fontWeight: "600", color: "#7c3aed" }}>{getProjectName(task.projectId)}</td>
                <td style={{ padding: "10px", fontWeight: "600", color: "#0284c7" }}>{getMemberName(task.memberId)}</td>
                <td style={{ padding: "10px" }}>{task.title}</td>
                <td style={{ padding: "10px" }}>{task.description}</td>
                <td style={{ padding: "10px" }}>{task.status}</td>
                <td style={{ padding: "10px" }}>{new Date(task.dueDate).toLocaleDateString()}</td>
                <td style={{ padding: "10px", display: "flex", gap: "6px" }}>
                  <button onClick={() => handleEdit(task)} style={{ background: "#3b82f6", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}>Edit</button>
                  <button onClick={() => handleDelete(task.taskId)} style={{ background: "#ef4444", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Task;
