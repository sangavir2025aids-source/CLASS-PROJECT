import { NavLink, Outlet, useNavigate } from "react-router-dom";

function AdminLayout() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Left Sidebar */}
            <aside className="flex w-64 flex-col justify-between bg-purple-900 p-6 text-white shadow-xl">
                <div>
                    <h2 className="mb-8 border-b border-purple-700 pb-4 text-2xl font-bold">
                        Admin Panel
                    </h2>

                    <nav className="flex flex-col gap-3">
                        <NavLink
                            to="/admin/dashboard"
                            className={({ isActive }) =>
                                `rounded-xl px-4 py-3 font-semibold transition ${
                                    isActive
                                        ? "bg-purple-600 text-white shadow"
                                        : "text-purple-200 hover:bg-purple-800"
                                }`
                            }
                        >
                            Dashboard
                        </NavLink>

                        <NavLink
                            to="/admin/userdetails"
                            className={({ isActive }) =>
                                `rounded-xl px-4 py-3 font-semibold transition ${
                                    isActive
                                        ? "bg-purple-600 text-white shadow"
                                        : "text-purple-200 hover:bg-purple-800"
                                }`
                            }
                        >
                            User Details
                        </NavLink>
                    </nav>
                </div>

                <button
                    onClick={handleLogout}
                    className="rounded-xl bg-pink-600 px-4 py-3 font-bold text-white transition hover:bg-pink-700"
                >
                    Logout
                </button>
            </aside>

            {/* Right Content */}
            <main className="flex-1">
                <Outlet />
            </main>
        </div>
    );
}

export default AdminLayout;
