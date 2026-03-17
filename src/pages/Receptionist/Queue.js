import { useEffect, useState } from "react";
import api from "../../utils/axios";

function Queue() {
    const [queue, setQueue] = useState([]);

    useEffect(() => {
        fetchQueue();
    }, []);

    const fetchQueue = async () => {
        try {
            const res = await api.get("/queue?date=2026-03-18"); // you can make dynamic later
            setQueue(res.data.data || res.data);
        } catch (err) {
            console.log(err.response?.data);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await api.patch(`/queue/${id}`, { status });
            fetchQueue();
        } catch (err) {
            console.log(err.response?.data);
        }
    };

    return (
        <div>
            <h2>Daily Queue</h2>

            {queue.map((q) => (
                <div key={q.id}>
                    Token: {q.tokenNumber} | {q.status}

                    <button onClick={() => updateStatus(q.id, "in_progress")}>
                        Start
                    </button>

                    <button onClick={() => updateStatus(q.id, "done")}>
                        Done
                    </button>

                    <button onClick={() => updateStatus(q.id, "skipped")}>
                        Skip
                    </button>
                </div>
            ))}
        </div>
    );
}

export default Queue;