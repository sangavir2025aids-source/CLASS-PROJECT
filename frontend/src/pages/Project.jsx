import { useEffect, useState } from "react";

const INITIAL_FORM = {
  userId: "",
  projectId: "",
  title: "",
  description: "",
  teamId: "",
};

function Project() {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem("local_projects");
    return saved ? JSON.parse(saved) : [];
  });

  // Load Team list so "Select Team" dropdown shows your created team members
  const [team] = useState(() => {
    const saved = localStorage.getItem("local_team");
    return saved ? JSON.parse(saved) : [];
  });

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("local_projects", JSON.stringify(projects));
  }, [projects]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (projects.some((p) => p.projectId === formData.projectId)) {
      setError(`Project ID ${formData.projectId} already exists!`);
      return;
    }

    setProjects([...projects, formData]);
    setFormData(INITIAL_FORM);
  };

  const handleDelete = (projectId) => {
    if (!window.confirm(`Delete ${projectId}?`)) return;
    setProjects(projects.filter((p) => p.projectId !== projectId));
  };

  const labelStyle = {
    display: "block",
    fontSize: "13px",
    fontWeight: "600",
    color: "#334155",
    marginBottom: "6px",
  };

  const inputStyle = {
    width: "100%",
    padding: "11px 14px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    marginBottom: "16px",
    boxSizing: "border-box",
    outline: "none",
    backgroundColor: "#f8fafc",
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f1f5f9", padding: "30px 16px", fontFamily: "sans-serif" }}>
      {/* Top Card: Create Project Form */}
      <div style={{ maxWidth: "650px", margin: "0 auto 24px auto", backgroundColor: "#ffffff", padding: "28px", borderRadius: "14px", boxShadow: "0 4px 16px rgba(15, 23, 42, 0.06)" }}>
        <h2 style={{ marginTop: 0, marginBottom: "20px", color: "#1e293b", fontSize: "20px" }}>Create New Project</h2>

        {error && (
          <p style={{ color: "#b91c1c", backgroundColor: "#fee2e2", padding: "10px", borderRadius: "8px", fontSize: "14px" }}>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <label style={labelStyle}>User ID</label>
          <input
            name="userId"
            placeholder="Enter User ID (e.g. USER 001)"
            value={formData.userId}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <label style={labelStyle}>Project ID</label>
          <input
            name="projectId"
            placeholder="Enter Project ID (e.g. PROJECT 001)"
            value={formData.projectId}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <label style={labelStyle}>Project Title</label>
          <input
            name="title"
            placeholder="Enter Project Title"
            value={formData.title}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <label style={labelStyle}>Description</label>
          <input
            name="description"
            placeholder="Enter Description"
            value={formData.description}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <label style={labelStyle}>Select Team</label>
          <select
            name="teamId"
            value={formData.teamId}
            onChange={handleChange}
            required
            style={inputStyle}
          >
            <option value="">Select Team</option>
            {team.map((m) => (
              <option key={m.memberId} value={m.memberId}>
                {m.memberId} - {m.name} ({m.role})
              </option>
            ))}
          </select>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              background: "linear-gradient(135deg, #4f46e5, #6366f1)",
              color: "#ffffff",
              border: "none",
              borderRadius: "8px",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
              marginTop: "6px",
            }}
          >
            Create Project
          </button>
        </form>
      </div>

      {/* Bottom Card: Project List */}
      <div style={{ maxWidth: "650px", margin: "0 auto", backgroundColor: "#ffffff", padding: "28px", borderRadius: "14px", boxShadow: "0 4px 16px rgba(15, 23, 42, 0.06)" }}>
        <h3 style={{ marginTop: 0, marginBottom: "16px", color: "#1e293b", fontSize: "18px" }}>
          Project List ({projects.length})
        </h3>

        {projects.length === 0 ? (
          <p style={{ color: "#64748b", fontSize: "14px" }}>No projects created yet.</p>
        ) : (
          projects.map((proj) => (
            <div
              key={proj.projectId}
              style={{
                border: "1px solid #e2e8f0",
                borderLeft: "4px solid #4f46e5",
                borderRadius: "10px",
                padding: "16px",
                marginBottom: "14px",
                backgroundColor: "#f8fafc",
              }}
            >
              <h4 style={{ margin: "0 0 8px 0", color: "#0f172a", fontSize: "16px" }}>{proj.title}</h4>
              <p style={{ margin: "4px 0", fontSize: "13px", color: "#475569" }}>
                <strong>Project ID:</strong> {proj.projectId}
              </p>
              <p style={{ margin: "4px 0", fontSize: "13px", color: "#475569" }}>
                <strong>User ID:</strong> {proj.userId}
              </p>
              <p style={{ margin: "4px 0", fontSize: "13px", color: "#475569" }}>
                <strong>Description:</strong> {proj.description}
              </p>
              <p style={{ margin: "4px 0 12px 0", fontSize: "13px", color: "#475569" }}>
                <strong>Assigned Team ID:</strong> {proj.teamId}
              </p>

              <button
                onClick={() => handleDelete(proj.projectId)}
                style={{
                  padding: "7px 14px",
                  backgroundColor: "#e11d48",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "6px",
                  fontSize: "13px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Project;
