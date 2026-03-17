import { useState } from "react";
import api from "../../utils/axios";
import { Outlet } from "react-router-dom";

function UserCreate() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "doctor"
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        const res = await api.post("/admin/users", form);
        console.log(res.data);
        alert("User created");
    } catch (err) {
        console.log(err.response.data); 
    }
};

    return (
        <div>

            <h2>Create User</h2>

            <form onSubmit={handleSubmit}>

                <input name="name" placeholder="Name" onChange={handleChange} />
                <input name="email" placeholder="Email" onChange={handleChange} />
                <input name="password" placeholder="Password" onChange={handleChange} />

                <select name="role" onChange={handleChange}>
                    <option value="doctor">Doctor</option>
                    <option value="receptionist">Receptionist</option>
                    <option value="patient">Patient</option>
                </select>

                <button type="submit">Create</button>

            </form>
        <Outlet/>
        </div>
    )
}
export default UserCreate;