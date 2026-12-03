
import React, { useState } from 'react';
import API from '../components/formschema/api';

function Dashboard() {

    const [userdata, setUserdata] = useState({
        username: "",
        name: "",
        password: ""
    });

    const checkendpoint = async () => {
        try {
            const response = await API.get("/api/get");

            console.log(response.data);

        } catch (error) {
            console.log("API Error:", error.response?.data || error.message);
        }
    };

    return (
        <>
            <div>{userdata.username}</div>
            <div>{userdata.name}</div>
            <div>{userdata.password}</div>

            <button onClick={checkendpoint}>
                Click me
            </button>
        </>
    );
}

export default Dashboard;
