import { useEffect, useState } from "react";

const INITIAL_FORM = {
  memberId: "",
  name: "",
  role: "",
  email: "",
  department: "",
  status: "Active",
};

function Team() {
  const [members, setMembers] = useState(() => {
    const saved = localStorage.getItem("local_team");
    return saved ? JSON.parse(saved) : [];
  });

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("local_team", JSON.stringify(members));
  }, [members]);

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
      setMembers(members.map((m) => (m.memberId === editingId ? formData : m)));
    } else {
      if (members.some((m) => m.memberId === formData.memberId)) {
        setError(`Member ID ${formData.memberId} already exists!`);
        return;
      }
      setMembers([...members, formData]);
    }
    resetForm();
  };

  const handleEdit = (member) => {
    setEditingId(member.memberId);
    setFormData(member);
  };

  const handleDelete = (memberId) => {
    if (!window.confirm(`Remove team member ${memberId}?`)) return;
    setMembers(members.filter((m) => m.memberId !== memberId));
  };

  return (
    <div style={{ maxWidth: "1000px", margin: "20px auto", padding: "0 16px", fontFamily: "sans-serif" }}>
      <h2>Team Management</h2>

      {error && <p style={{ color: "red", background: "#fee2e2", padding: "10px", borderRadius: "6px" }}>{error}</p>}

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "10px", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", marginBottom: "24px", background: "#f8fafc", padding: "16px", borderRadius: "8px" }}>
        <input name="memberId" placeholder="Member ID (TM-001)" value={formData.memberId} onChange={handleChange} disabled={!!editingId} required style={{ padding: "8px" }} />
        <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required style={{ padding: "8px" }} />
        <input name="role" placeholder="Role (e.g. Developer)" value={formData.role} onChange={handleChange} required style={{ padding: "8px" }} />
        <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required style={{ padding: "8px" }} />
        <input name="department" placeholder="Department (e.g. IT)" value={formData.department} onChange={handleChange} required style={{ padding: "8px" }} />
        <select name="status" value={formData.status} onChange={handleChange} style={{ padding: "8px" }}>
          <option value="Active">Active</option>
          <option value="On Leave">On Leave</option>
          <option value="Inactive">Inactive</option>
        </select>

        <div style={{ display: "flex", gap: "8px" }}>
          <button type="submit" style={{ padding: "8px 16px", background: "#16a34a", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}>
            {editingId ? "Update" : "Add Member"}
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
            <th style={{ padding: "10px" }}>Member ID</th>
            <th style={{ padding: "10px" }}>Name</th>
            <th style={{ padding: "10px" }}>Role</th>
            <th style={{ padding: "10px" }}>Email</th>
            <th style={{ padding: "10px" }}>Department</th>
            <th style={{ padding: "10px" }}>Status</th>
            <th style={{ padding: "10px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {members.length === 0 ? (
            <tr><td colSpan="7" style={{ padding: "16px", textAlign: "center" }}>No team members found.</td></tr>
          ) : (
            members.map((member) => (
              <tr key={member.memberId} style={{ borderBottom: "1px solid #e2e8f0" }}>
                <td style={{ padding: "10px", fontWeight: "bold" }}>{member.memberId}</td>
                <td style={{ padding: "10px" }}>{member.name}</td>
                <td style={{ padding: "10px" }}>{member.role}</td>
                <td style={{ padding: "10px" }}>{member.email}</td>
                <td style={{ padding: "10px" }}>{member.department}</td>
                <td style={{ padding: "10px" }}>{member.status}</td>
                <td style={{ padding: "10px", display: "flex", gap: "6px" }}>
                  <button onClick={() => handleEdit(member)} style={{ background: "#3b82f6", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}>Edit</button>
                  <button onClick={() => handleDelete(member.memberId)} style={{ background: "#ef4444", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Team;
