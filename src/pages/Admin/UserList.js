import { useEffect, useState } from "react";
import api from "../../utils/axios";

function UserList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await api.get("/admin/users");
            console.log(res.data);

            // handle both cases
            setUsers(res.data.data || res.data);

        } catch (err) {
            console.log(err.response?.data || err.message);
        }
    };

    return (
        <div>
            <h2>Users List</h2>

            {users.length === 0 ? (
                <p>No users found</p>
            ) : (
                users.map((u) => (
                    <div key={u.id}>
                        {u.name} - {u.role} - {u.email}
                    </div>
                ))
            )}
        </div>
    );
}

export default UserList;