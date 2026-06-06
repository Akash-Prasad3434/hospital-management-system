import { useEffect, useState } from "react";
import { getAllDoctors, addDoctor } from "../api/doctorApi";
import axiosInstance from "../api/axiosInstance";

export default function Doctors() {
    const [doctors, setDoctors] = useState([]);
    const [name, setName] = useState("");
    const [specialization, setSpecialization] = useState("");
    const [editId, setEditId] = useState(null);

    useEffect(() => { fetchDoctors(); }, []);

    const fetchDoctors = async () => {
        const res = await getAllDoctors();
        setDoctors(res.data);
    };

    const handleSubmit = async () => {
        if (!name || !specialization) return;

        if (editId) {
            await axiosInstance.put(`/doctors/${editId}`, 
                { name, specialization });
            setEditId(null);
        } else {
            await addDoctor({ name, specialization });
        }

        setName("");
        setSpecialization("");
        fetchDoctors();
    };

    const handleEdit = (doctor) => {
        setEditId(doctor.id);
        setName(doctor.name);
        setSpecialization(doctor.specialization);
    };

    const handleDelete = async (id) => {
        await axiosInstance.delete(`/doctors/${id}`);
        fetchDoctors();
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Doctors</h2>

            <div style={{ marginBottom: "20px" }}>
                <input
                    placeholder="Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    style={{ marginRight: "10px", padding: "6px" }}
                />
                <input
                    placeholder="Specialization"
                    value={specialization}
                    onChange={e => setSpecialization(e.target.value)}
                    style={{ marginRight: "10px", padding: "6px" }}
                />
                <button onClick={handleSubmit} 
                    style={{ padding: "6px 14px",
                             background: editId ? "#f0a500" : "#1a1a2e",
                             color: "white", border: "none",
                             borderRadius: "4px", cursor: "pointer" }}>
                    {editId ? "Update Doctor" : "Add Doctor"}
                </button>
                {editId && (
                    <button onClick={() => {
                        setEditId(null);
                        setName("");
                        setSpecialization("");
                    }} style={{ marginLeft: "8px", padding: "6px 14px",
                                background: "#ccc", border: "none",
                                borderRadius: "4px", cursor: "pointer" }}>
                        Cancel
                    </button>
                )}
            </div>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Specialization</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {doctors.map(d => (
                        <tr key={d.id}>
                            <td>{d.id}</td>
                            <td>{d.name}</td>
                            <td>{d.specialization}</td>
                            <td>
                                <button onClick={() => handleEdit(d)}
                                    style={{ marginRight: "6px",
                                             padding: "4px 10px",
                                             background: "#f0a500",
                                             border: "none",
                                             borderRadius: "4px",
                                             cursor: "pointer" }}>
                                    Edit
                                </button>
                                <button onClick={() => handleDelete(d.id)}
                                    style={{ padding: "4px 10px",
                                             background: "#e53935",
                                             color: "white",
                                             border: "none",
                                             borderRadius: "4px",
                                             cursor: "pointer" }}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}