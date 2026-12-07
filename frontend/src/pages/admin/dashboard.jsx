
import { useEffect, useState } from "react";
import API from "../../components/formschema/api";

function Dashboard() {
    const [userdata, setUserdata] = useState(null);

    useEffect(() => {
        const getdata = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/user/mydetails", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response.data.success) {
                    setUserdata(response.data.data);
                }
            } catch (error) {
                console.log("Error:", error.response?.data || error.message);
            }
        };

        getdata();
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-indigo-100 p-6 md:p-10">
            <div className="mx-auto max-w-6xl">

                <div className="mb-8 rounded-2xl bg-gradient-to-r from-purple-700 to-indigo-600 p-8 text-white shadow-xl">
                    <h1 className="text-3xl font-bold md:text-4xl">
                        Admin Dashboard
                    </h1>
                    <p className="mt-2 text-purple-100">
                        Welcome to your administration panel
                    </p>
                </div>

                <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xl md:p-8">
                    <h3 className="mb-6 border-b border-purple-100 pb-4 text-2xl font-bold text-purple-800">
                        Admin Details
                    </h3>

                    {userdata ? (
                        <div className="overflow-x-auto">
                            <table className="w-full overflow-hidden rounded-xl border border-purple-200 text-left">
                                <thead className="bg-purple-700 text-white">
                                    <tr>
                                        <th className="px-5 py-4 font-semibold">S.NO</th>
                                        <th className="px-5 py-4 font-semibold">User ID</th>
                                        <th className="px-5 py-4 font-semibold">Name</th>
                                        <th className="px-5 py-4 font-semibold">Email</th>
                                        <th className="px-5 py-4 font-semibold">Age</th>
                                        <th className="px-5 py-4 font-semibold">Role</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    <tr className="bg-white transition hover:bg-purple-50">
                                        <td className="border-b border-purple-100 px-5 py-4 text-gray-700">1</td>
                                        <td className="border-b border-purple-100 px-5 py-4 text-sm text-gray-600">{userdata._id}</td>
                                        <td className="border-b border-purple-100 px-5 py-4 font-semibold text-purple-800">{userdata.name}</td>
                                        <td className="border-b border-purple-100 px-5 py-4 text-gray-700">{userdata.email}</td>
                                        <td className="border-b border-purple-100 px-5 py-4 text-gray-700">{userdata.age}</td>
                                        <td className="border-b border-purple-100 px-5 py-4">
                                            <span className="rounded-full bg-green-100 px-4 py-1.5 text-sm font-semibold text-green-700">
                                                {userdata.role}
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-12">
                            <div className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-purple-700"></div>
                            <p className="font-medium text-purple-600">
                                Loading admin details...
                            </p>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}

export default Dashboard;
