import { BrowserRouter, Routes, Route } from "react-router-dom";

import Project from "./pages/Project";
import Task from "./pages/Task";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Calendar from "./pages/Calendar";
import Clients from "./pages/Clients";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";
import Team from "./pages/Team";

// Admin pages
import Adminlayout from "./pages/admin/adminlayout";
import AdminDashboard from "./pages/admin/dashboard";
import AdminSettings from "./pages/admin/Settings";
import UserDetails from "./pages/admin/UserDetails";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Login and Register */}
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Existing Routes */}
                <Route path="/project" element={<Project />} />
                <Route path="/task" element={<Task />} />
                <Route path="/tasks" element={<Task />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/calender" element={<Calendar />} />
                <Route path="/clients" element={<Clients />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/team" element={<Team />} />

                {/* Admin Routes */}
                <Route path="/admin" element={<Adminlayout />}>
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="settings" element={<AdminSettings />} />
                    <Route path="userdetails" element={<UserDetails />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
