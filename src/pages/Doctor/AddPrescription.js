import { useState } from "react";
import api from "../../utils/axios";
import { useParams } from "react-router-dom";

function AddPrescription() {
    const { id } = useParams();

    const [form, setForm] = useState({
        medicines: "",
        notes: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.post(`/prescriptions/${id}`, form);
            alert("Prescription added");
        } catch (err) {
            console.log(err.response?.data);
        }
    };

    return (
        <div>
            <h2>Add Prescription</h2>

            <form onSubmit={handleSubmit}>
                <input name="medicines" placeholder="Medicines" onChange={handleChange} />
                <input name="notes" placeholder="Notes" onChange={handleChange} />

                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default AddPrescription;