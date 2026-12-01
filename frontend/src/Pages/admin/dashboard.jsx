import { useEffect, useState } from "react";
import API from "../../components/formschema/api";

function Dashboard() {
  const [userdata, setUserdata] = useState([]);

  useEffect(() => {
    const getdata = async () => {
      try {
        const response = await API.get("/api/users/getUsers");

        if (response.data.success === true) {
          setUserdata(response.data.users || response.data.data || []);
        } else {
          console.log(response.data.message);
        }
      } catch (error) {
        console.error(error.response?.data || error.message);
      }
    };

    getdata();
  }, []);

  return (
    <div className="bg-amber-200 min-h-screen w-full p-5">
      <h1 className="mb-4 text-2xl font-bold"> Dashboard</h1>

      <table className="m-5 w-[70%] border-2 border-amber-500 bg-white">
        <thead className="border-b-2 bg-gray-200">
          <tr>
            <th className="border-r-2 p-2">S.no</th>
            <th className="border-r-2 p-2">User ID</th>
            <th className="border-r-2 p-2">Name</th>
            <th className="border-r-2 p-2">Email</th>
            <th className="p-2">Age</th>
          </tr>
        </thead>

        <tbody>
          {userdata.map((user, index) => (
            <tr key={user._id} className="border-b-2">
              <td className="border-r-2 p-2">{index + 1}</td>
              <td className="border-r-2 p-2">{user._id}</td>
              <td className="border-r-2 p-2">{user.name}</td>
              <td className="border-r-2 p-2">{user.email}</td>
              <td className="p-2">{user.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;