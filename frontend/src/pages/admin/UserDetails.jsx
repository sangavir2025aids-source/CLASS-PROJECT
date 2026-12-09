import { useEffect, useState } from "react";
import API from "../../components/formschema/api";

function Userdetails() {
    const [userdata, setUserdata] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getdata = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await API.get("/api/user/getusers", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response.data.success === true) {
                    setUserdata(response.data.data);
                }
            } catch (error) {
                console.log("Error:", error.response?.data || error.message);
            } finally {
                setLoading(false);
            }
        };

        getdata();
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-100 via-white to-indigo-100 p-6 md:p-10">
            <div className="mx-auto max-w-6xl">

                <div className="mb-8 rounded-2xl bg-gradient-to-r from-purple-700 to-indigo-600 p-8 text-white shadow-xl">
                    <h1 className="text-3xl font-bold md:text-4xl">
                        User Details
                    </h1>
                    <p className="mt-2 text-purple-100">
                        All registered users from MongoDB database
                    </p>
                </div>

                <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xl md:p-8">
                    <h3 className="mb-6 border-b border-purple-100 pb-4 text-2xl font-bold text-purple-800">
                        All Users ({userdata.length})
                    </h3>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-12">
                            <div className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-purple-700"></div>
                            <p className="font-medium text-purple-600">
                                Loading user details...
                            </p>
                        </div>
                    ) : (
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
                                    {userdata.map((user, index) => (
                                        <tr key={user._id} className="bg-white transition hover:bg-purple-50">
                                            <td className="border-b border-purple-100 px-5 py-4 text-gray-700">
                                                {index + 1}
                                            </td>
                                            <td className="border-b border-purple-100 px-5 py-4 text-sm text-gray-600">
                                                {user._id}
                                            </td>
                                            <td className="border-b border-purple-100 px-5 py-4 font-semibold text-purple-800">
                                                {user.name}
                                            </td>
                                            <td className="border-b border-purple-100 px-5 py-4 text-gray-700">
                                                {user.email}
                                            </td>
                                            <td className="border-b border-purple-100 px-5 py-4 text-gray-700">
                                                {user.age}
                                            </td>
                                            <td className="border-b border-purple-100 px-5 py-4">
                                                <span className="rounded-full bg-green-100 px-4 py-1.5 text-sm font-semibold text-green-700">
                                                    {user.role}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}

export default Userdetails;
