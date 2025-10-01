import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function Upload() {
    const [claimsFile, setClaimsFile] = useState(null);
    const [techFile, setTechFile] = useState(null);
    const [medFile, setMedFile] = useState(null);
    const [tenant, setTenant] = useState("default");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const formData = new FormData();
            formData.append("claims", claimsFile);
            formData.append("technical", techFile);
            formData.append("medical", medFile);
            formData.append("tenant", tenant);

            await api.post("/api/upload", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            navigate("/dashboard");
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-6">Upload Files</h1>
            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded-xl shadow space-y-4 max-w-md"
            >
                <select
                    className="w-full border p-2 rounded"
                    value={tenant}
                    onChange={(e) => setTenant(e.target.value)}
                >
                    <option value="default">Default Tenant</option>
                    <option value="hospitalA">Hospital A</option>
                    <option value="clinicB">Clinic B</option>
                </select>

                <input type="file" title="Claims File" onChange={(e) => setClaimsFile(e.target.files[0])} />
                <input type="file" title="Technical File" onChange={(e) => setTechFile(e.target.files[0])} />
                <input type="file" title="Medical File" onChange={(e) => setMedFile(e.target.files[0])} />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700"
                >
                    {loading ? "Validating..." : "Upload & Validate"}
                </button>
            </form>
        </div>
    );
}
