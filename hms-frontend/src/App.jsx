import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import Doctors from "./pages/Doctors";
import Patients from "./pages/Patients";
import Appointments from "./pages/Appointments";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

function Navbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav style={{
            padding: "14px 20px",
            background: "#1a1a2e",
            display: "flex",
            gap: "20px",
            alignItems: "center"
        }}>
            <Link to="/doctors"
                style={{ color: "white", 
                         textDecoration: "none" }}>
                Doctors
            </Link>
            <Link to="/patients"
                style={{ color: "white", 
                         textDecoration: "none" }}>
                Patients
            </Link>
            <Link to="/appointments"
                style={{ color: "white", 
                         textDecoration: "none" }}>
                Appointments
            </Link>
            <button
                onClick={handleLogout}
                style={{
                    marginLeft: "auto",
                    padding: "6px 16px",
                    background: "#e53935",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer"
                }}
            >
                Logout
            </button>
        </nav>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/*" element={
                    <ProtectedRoute>
                        <Navbar />
                        <Routes>
                            <Route path="/doctors" 
                                element={<Doctors />} />
                            <Route path="/patients" 
                                element={<Patients />} />
                            <Route path="/appointments" 
                                element={<Appointments />} />
                        </Routes>
                    </ProtectedRoute>
                } />
            </Routes>
        </BrowserRouter>
    );
}