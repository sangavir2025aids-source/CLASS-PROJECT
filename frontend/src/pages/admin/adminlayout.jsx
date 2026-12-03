import { Link, Outlet } from "react-router-dom";

function Adminlayout() {
  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="flex gap-6 bg-white p-5 shadow">
        <Link to="/admin/dashboard">Dashboard</Link>
        <Link to="/admin/settings">Settings</Link>
        <Link to="/admin/userdetails">User Details</Link>
      </nav>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default Adminlayout;