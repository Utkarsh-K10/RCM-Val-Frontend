import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            await api.post("/api/auth/login", { username, password });
            navigate("/api/upload");
        } catch (err) {
            setError("Invalid username or password", err);
        }
    };

    return (
        <div className="h-screen flex flex-col items-center justify-center bg-gray-100">
            <form
                onSubmit={handleLogin}
                className="bg-white shadow-md rounded-xl p-8 w-96"
            >
                <h1 className="text-xl font-bold mb-6">Secure Login</h1>
                {error && <p className="text-red-600 mb-2">{error}</p>}
                <input
                    type="text"
                    placeholder="Username"
                    className="w-full border p-2 rounded mb-3"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="w-full border p-2 rounded mb-6"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                >
                    Login
                </button>
            </form>
        </div>
    );
}
