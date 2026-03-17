import { useEffect, useState } from "react";
import api from "../../utils/axios";

function MyPrescriptions() {
    const [data, setData] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const res = await api.get("/prescriptions/my");
            setData(res.data.data || res.data);
        } catch (err) {
            console.log(err.response?.data);
        }
    };

    return (
        <div>
            <h2>My Prescriptions</h2>

            {data.map((p) => (
                <div key={p.id}>
                    {p.medicines} - {p.notes}
                </div>
            ))}
        </div>
    );
}

export default MyPrescriptions;