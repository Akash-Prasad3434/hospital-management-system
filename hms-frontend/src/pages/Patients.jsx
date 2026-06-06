import { useEffect, useState } from "react";
import { getAllPatients, addPatient } from "../api/patientApi";
import axiosInstance from "../api/axiosInstance";

export default function Patients() {
    const [patients, setPatients] = useState([]);
    const [name, setName] = useState("");
    const [bloodGroup, setBloodGroup] = useState("");
    const [address, setAddress] = useState("");
    const [editId, setEditId] = useState(null);

    useEffect(() => { fetchPatients(); }, []);

    const fetchPatients = async () => {
        const res = await getAllPatients();
        setPatients(res.data);
    };

    const handleSubmit = async () => {
        if (!name || !bloodGroup || !address) return;

        if (editId) {
            await axiosInstance.put(`/patients/${editId}`,
                { name, bloodGroup, address });
            setEditId(null);
        } else {
            await addPatient({ name, bloodGroup, address });
        }

        setName("");
        setBloodGroup("");
        setAddress("");
        fetchPatients();
    };

    const handleEdit = (patient) => {
        setEditId(patient.id);
        setName(patient.name);
        setBloodGroup(patient.bloodGroup);
        setAddress(patient.address);
    };

    const handleDelete = async (id) => {
        await axiosInstance.delete(`/patients/${id}`);
        fetchPatients();
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Patients</h2>

            <div style={{ marginBottom: "20px" }}>
                <input
                    placeholder="Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    style={{ marginRight: "10px", padding: "6px" }}
                />
                <input
                    placeholder="Blood Group"
                    value={bloodGroup}
                    onChange={e => setBloodGroup(e.target.value)}
                    style={{ marginRight: "10px", padding: "6px" }}
                />
                <input
                    placeholder="Address"
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    style={{ marginRight: "10px", padding: "6px" }}
                />
                <button onClick={handleSubmit}
                    style={{ padding: "6px 14px",
                             background: editId ? "#f0a500" : "#1a1a2e",
                             color: "white", border: "none",
                             borderRadius: "4px", cursor: "pointer" }}>
                    {editId ? "Update Patient" : "Add Patient"}
                </button>
                {editId && (
                    <button onClick={() => {
                        setEditId(null);
                        setName("");
                        setBloodGroup("");
                        setAddress("");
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
                        <th>Blood Group</th>
                        <th>Address</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {patients.map(p => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>{p.bloodGroup}</td>
                            <td>{p.address}</td>
                            <td>
                                <button onClick={() => handleEdit(p)}
                                    style={{ marginRight: "6px",
                                             padding: "4px 10px",
                                             background: "#f0a500",
                                             border: "none",
                                             borderRadius: "4px",
                                             cursor: "pointer" }}>
                                    Edit
                                </button>
                                <button onClick={() => handleDelete(p.id)}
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