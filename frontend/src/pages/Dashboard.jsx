import { useEffect, useState } from "react";

function Dashboard() {
  const [teams, setTeams] = useState(() => JSON.parse(localStorage.getItem("local_team") || "[]"));
  const [projects, setProjects] = useState(() => JSON.parse(localStorage.getItem("local_projects") || "[]"));
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem("local_tasks") || "[]"));

  const [teamForm, setTeamForm] = useState({ memberId: "", name: "", role: "" });
  const [projForm, setProjForm] = useState({ projectId: "", title: "", teamId: "" });
  const [taskForm, setTaskForm] = useState({ taskId: "", projectId: "", title: "", description: "" });

  useEffect(() => localStorage.setItem("local_team", JSON.stringify(teams)), [teams]);
  useEffect(() => localStorage.setItem("local_projects", JSON.stringify(projects)), [projects]);
  useEffect(() => localStorage.setItem("local_tasks", JSON.stringify(tasks)), [tasks]);

  const addTeam = (e) => {
    e.preventDefault();
    if (teams.some((t) => t.memberId === teamForm.memberId)) return alert("Team ID exists");
    setTeams([...teams, teamForm]);
    setTeamForm({ memberId: "", name: "", role: "" });
  };

  const addProject = (e) => {
    e.preventDefault();
    if (projects.some((p) => p.projectId === projForm.projectId)) return alert("Project ID exists");
    setProjects([...projects, projForm]);
    setProjForm({ projectId: "", title: "", teamId: "" });
  };

  const addTask = (e) => {
    e.preventDefault();
    if (tasks.some((t) => t.taskId === taskForm.taskId)) return alert("Task ID exists");
    const proj = projects.find((p) => p.projectId === taskForm.projectId);
    setTasks([...tasks, { ...taskForm, teamId: proj ? proj.teamId : "", accepted: false }]);
    setTaskForm({ taskId: "", projectId: "", title: "", description: "" });
  };

  const toggleAccept = (taskId) => {
    setTasks(tasks.map((t) => (t.taskId === taskId ? { ...t, accepted: !t.accepted } : t)));
  };

  const getTeam = (id) => {
    const t = teams.find((m) => m.memberId === id);
    return t ? `${t.name} (${t.role})` : id;
  };

  const getProj = (id) => {
    const p = projects.find((pr) => pr.projectId === id);
    return p ? `${p.title} (${p.projectId})` : id;
  };

  const card = { background: "#fff", padding: "20px", borderRadius: "10px", border: "1px solid #e2e8f0" };
  const input = { width: "100%", padding: "10px", marginBottom: "10px", borderRadius: "6px", border: "1px solid #cbd5e1", boxSizing: "border-box" };
  const btn = (bg) => ({ width: "100%", padding: "10px", background: bg, color: "#fff", border: "none", borderRadius: "6px", fontWeight: "600", cursor: "pointer" });

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9", padding: "24px", fontFamily: "sans-serif" }}>
      <h2 style={{ marginTop: 0 }}>Project & Task Dashboard</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "18px", marginBottom: "24px" }}>
        <div style={card}>
          <h3 style={{ marginTop: 0, color: "#0284c7" }}>Step 1: Add Team</h3>
          <form onSubmit={addTeam}>
            <input style={input} placeholder="Team ID (TM-01)" value={teamForm.memberId} onChange={(e) => setTeamForm({ ...teamForm, memberId: e.target.value })} required />
            <input style={input} placeholder="Member Name" value={teamForm.name} onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })} required />
            <input style={input} placeholder="Role" value={teamForm.role} onChange={(e) => setTeamForm({ ...teamForm, role: e.target.value })} required />
            <button type="submit" style={btn("#0284c7")}>Add Team</button>
          </form>
        </div>

        <div style={card}>
          <h3 style={{ marginTop: 0, color: "#4f46e5" }}>Step 2: Project & Team</h3>
          <form onSubmit={addProject}>
            <input style={input} placeholder="Project ID (PRJ-01)" value={projForm.projectId} onChange={(e) => setProjForm({ ...projForm, projectId: e.target.value })} required />
            <input style={input} placeholder="Project Title" value={projForm.title} onChange={(e) => setProjForm({ ...projForm, title: e.target.value })} required />
            <select style={input} value={projForm.teamId} onChange={(e) => setProjForm({ ...projForm, teamId: e.target.value })} required>
              <option value="">-- Select Team --</option>
              {teams.map((t) => (
                <option key={t.memberId} value={t.memberId}>{t.name} ({t.role})</option>
              ))}
            </select>
            <button type="submit" style={btn("#4f46e5")}>Create & Assign Team</button>
          </form>
        </div>

        <div style={card}>
          <h3 style={{ marginTop: 0, color: "#16a34a" }}>Step 3: Allocate Task</h3>
          <form onSubmit={addTask}>
            <input style={input} placeholder="Task ID (TSK-01)" value={taskForm.taskId} onChange={(e) => setTaskForm({ ...taskForm, taskId: e.target.value })} required />
            <select style={input} value={taskForm.projectId} onChange={(e) => setTaskForm({ ...taskForm, projectId: e.target.value })} required>
              <option value="">-- Select Project --</option>
              {projects.map((p) => (
                <option key={p.projectId} value={p.projectId}>{p.title} → {getTeam(p.teamId)}</option>
              ))}
            </select>
            <input style={input} placeholder="Task Title" value={taskForm.title} onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })} required />
            <input style={input} placeholder="Description" value={taskForm.description} onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })} required />
            <button type="submit" style={btn("#16a34a")}>Allocate Task</button>
          </form>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "18px" }}>
        <div style={card}>
          <h3 style={{ marginTop: 0 }}>Projects & Assigned Teams ({projects.length})</h3>
          {projects.map((p) => (
            <div key={p.projectId} style={{ padding: "12px", borderLeft: "4px solid #4f46e5", background: "#f8fafc", borderRadius: "6px", marginBottom: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <strong>{p.title}</strong> ({p.projectId})
                <div style={{ fontSize: "13px", color: "#0284c7" }}>Team: <strong>{getTeam(p.teamId)}</strong></div>
              </div>
              <button onClick={() => setProjects(projects.filter((x) => x.projectId !== p.projectId))} style={{ background: "#ef4444", color: "#fff", border: "none", padding: "6px 10px", borderRadius: "6px", cursor: "pointer" }}>Delete</button>
            </div>
          ))}
        </div>

        <div style={card}>
          <h3 style={{ marginTop: 0 }}>Allocated Tasks ({tasks.length})</h3>
          {tasks.map((t) => (
            <div key={t.taskId} style={{ padding: "12px", borderLeft: `4px solid ${t.accepted ? "#16a34a" : "#f59e0b"}`, background: "#f8fafc", borderRadius: "6px", marginBottom: "10px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
              <div>
                <strong>{t.title}</strong> ({t.taskId}){" "}
                <span style={{ fontSize: "11px", fontWeight: "700", padding: "2px 8px", borderRadius: "10px", background: t.accepted ? "#dcfce7" : "#fef3c7", color: t.accepted ? "#166534" : "#92400e" }}>
                  {t.accepted ? "Accepted" : "Not Accepted"}
                </span>
                <div style={{ fontSize: "13px", color: "#475569" }}>{t.description}</div>
                <div style={{ fontSize: "12px", color: "#4f46e5" }}>Project: {getProj(t.projectId)} | Team: {getTeam(t.teamId)}</div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                <button onClick={() => toggleAccept(t.taskId)} style={{ background: t.accepted ? "#64748b" : "#16a34a", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "5px", fontSize: "12px", cursor: "pointer" }}>
                  {t.accepted ? "Undo" : "Accept"}
                </button>
                <button onClick={() => setTasks(tasks.filter((x) => x.taskId !== t.taskId))} style={{ background: "#ef4444", color: "#fff", border: "none", padding: "5px 10px", borderRadius: "5px", fontSize: "12px", cursor: "pointer" }}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
