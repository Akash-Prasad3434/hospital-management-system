import { useEffect, useState } from "react";
import { getAllAppointments, bookAppointment } from "../api/appointmentApi";

export default function Appointments() {
    const [appointments, setAppointments] = useState([]);
    const [doctorId, setDoctorId] = useState("");
    const [patientId, setPatientId] = useState("");
    const [scheduledAt, setScheduledAt] = useState("");

    useEffect(() => { fetchAppointments(); }, []);

    const fetchAppointments = async () => {
        const res = await getAllAppointments();
        setAppointments(res.data);
    };

    const handleBook = async () => {
        if (!doctorId || !patientId || !scheduledAt) return;
        await bookAppointment({
            doctorId, patientId,
            scheduledAt: scheduledAt.replace("T", "T") + ":00"
        });
        setDoctorId(""); setPatientId(""); setScheduledAt("");
        fetchAppointments();
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Appointments</h2>
            <div style={{ marginBottom: "20px" }}>
                <input placeholder="Doctor ID" value={doctorId}
                    onChange={e => setDoctorId(e.target.value)}
                    style={{ marginRight: "10px", padding: "6px", width: "100px" }} />
                <input placeholder="Patient ID" value={patientId}
                    onChange={e => setPatientId(e.target.value)}
                    style={{ marginRight: "10px", padding: "6px", width: "100px" }} />
                <input type="datetime-local" value={scheduledAt}
                    onChange={e => setScheduledAt(e.target.value)}
                    style={{ marginRight: "10px", padding: "6px" }} />
                <button onClick={handleBook} style={{ padding: "6px 14px" }}>
                    Book
                </button>
            </div>
            <table border="1" cellPadding="10">
                <thead>
                    <tr><th>ID</th><th>Doctor</th>
                    <th>Patient</th><th>Date</th><th>Status</th></tr>
                </thead>
                <tbody>
                    {appointments.map(a => (
                        <tr key={a.id}>
                            <td>{a.id}</td>
                            <td>{a.doctor.name}</td>
                            <td>{a.patient.name}</td>
                            <td>{a.scheduledAt}</td>
                            <td>{a.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}