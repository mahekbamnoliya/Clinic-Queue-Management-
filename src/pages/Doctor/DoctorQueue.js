import { useEffect, useState } from "react";
import api from "../../utils/axios";
import { useNavigate } from "react-router-dom";

function DoctorQueue() {
    const [queue, setQueue] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchQueue();
    }, []);

    const fetchQueue = async () => {
        try {
            const res = await api.get("/doctor/queue");
            setQueue(res.data.data || res.data);
        } catch (err) {
            console.log(err.response?.data);
        }
    };

    return (
        <div>
            <h2>Doctor Queue</h2>

            {queue.map((q) => (
                <div key={q.id}>
                    Token: {q.tokenNumber} | Patient: {q.patientName}

                    <button onClick={() => navigate(`/prescription/${q.appointmentId}`)}>
                        Add Prescription
                    </button>
                </div>
            ))}
        </div>
    );
}

export default DoctorQueue;