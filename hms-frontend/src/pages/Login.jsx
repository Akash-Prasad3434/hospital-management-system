import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/authApi";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async () => {
        if (!email || !password) {
            setError("Please enter email and password");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const res = await login(email, password);
            // save token to localStorage
            localStorage.setItem("token", res.data.token);
            // redirect to doctors page
            navigate("/doctors");
        } catch (err) {
            setError("Invalid email or password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            background: "#f0f2f5"
        }}>
            <div style={{
                background: "white",
                padding: "40px",
                borderRadius: "12px",
                boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
                width: "360px"
            }}>
                <h2 style={{ 
                    textAlign: "center", 
                    marginBottom: "24px",
                    color: "#1a1a2e"
                }}>
                    HMS Login
                </h2>

                {error && (
                    <div style={{
                        background: "#ffebee",
                        color: "#c62828",
                        padding: "10px",
                        borderRadius: "6px",
                        marginBottom: "16px",
                        fontSize: "13px"
                    }}>
                        {error}
                    </div>
                )}

                <div style={{ marginBottom: "16px" }}>
                    <label style={{ 
                        fontSize: "13px", 
                        color: "#555",
                        display: "block",
                        marginBottom: "6px"
                    }}>
                        Email
                    </label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        style={{
                            width: "100%",
                            padding: "10px",
                            borderRadius: "6px",
                            border: "1px solid #ddd",
                            fontSize: "14px",
                            boxSizing: "border-box"
                        }}
                    />
                </div>

                <div style={{ marginBottom: "24px" }}>
                    <label style={{ 
                        fontSize: "13px", 
                        color: "#555",
                        display: "block",
                        marginBottom: "6px"
                    }}>
                        Password
                    </label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        onKeyDown={e => 
                            e.key === "Enter" && handleLogin()}
                        style={{
                            width: "100%",
                            padding: "10px",
                            borderRadius: "6px",
                            border: "1px solid #ddd",
                            fontSize: "14px",
                            boxSizing: "border-box"
                        }}
                    />
                </div>

                <button
                    onClick={handleLogin}
                    disabled={loading}
                    style={{
                        width: "100%",
                        padding: "12px",
                        background: "#1a1a2e",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        fontSize: "15px",
                        cursor: loading ? "not-allowed" : "pointer",
                        opacity: loading ? 0.7 : 1
                    }}
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
            </div>
        </div>
    );
}