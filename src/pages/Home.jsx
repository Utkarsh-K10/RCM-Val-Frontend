import { useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();

    return (
        <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
            <h1 className="text-4xl font-extrabold text-gray-800 mb-8">
                Humaein.ai
            </h1>
            <button
                onClick={() => navigate("/login")}
                className="px-6 py-3 bg-blue-600 text-white rounded-2xl shadow hover:bg-blue-700"
            >
                Login
            </button>
        </div>
    );
}
