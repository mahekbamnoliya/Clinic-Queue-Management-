import { useState } from "react";
import api from "../../utils/axios";

function BookAppointment() {
    const [appointmentDate, setAppointmentDate] = useState("");
    const [timeSlot, setTimeSlot] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = {
                appointmentDate: appointmentDate,
                timeSlot: timeSlot
            };

            console.log("SENDING:", data); // 🔥 CHECK THIS

            await api.post("/appointments", data);

            alert("Appointment booked");

        } catch (err) {
            console.log("ERROR:", err.response?.data);
        }
    };

    return (
        <div>
            <h2>Book Appointment</h2>

            <form onSubmit={handleSubmit}>

                {/* DATE */}
                <input
                    type="date"
                    value={appointmentDate}
                    onChange={(e) => setAppointmentDate(e.target.value)}
                    required
                />

                {/* TIME SLOT */}
                <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    required
                >
                    <option value="">Select Slot</option>
                    <option value="10:00-10:15">10:00 - 10:15</option>
                    <option value="10:15-10:30">10:15 - 10:30</option>
                    <option value="10:30-10:45">10:30 - 10:45</option>
                    <option value="10:45-11:00">10:45 - 11:00</option>
                </select>

                <button type="submit">Book</button>

            </form>
        </div>
    );
}

export default BookAppointment;