import { useEffect, useState } from "react";
import { getMyAppointments } from "../../servicies/appointmentService";
import { useNavigate } from "react-router-dom";

function MyAppointment() {
    const [appointments, setAppointments] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchAppointment();
    }, []);

    const fetchAppointment = async () => {
        try {
            const res = await getMyAppointments();
            setAppointments(res.data.data || res.data);
        } catch (err) {
            console.log(err.response?.data);
        }
    };

    return (
        <div>
            <h2>My Appointments</h2>

            {appointments.map((a) => (
                <div key={a.id}>
                    {a.date} - {a.time} - {a.status}

                    <button onClick={() => navigate(`/appointments/${a.id}`)}>
                        View
                    </button>
                </div>
            ))}
        </div>
    );
}

export default MyAppointment;