import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";
import api from "../api/api";

const apiBaseUrl = import.meta.env.LOCAL_API_BASE_URL;
if (apiBaseUrl) {
    api.defaults.baseURL = apiBaseUrl;
}

export default function Dashboard() {
    const [chartData, setChartData] = useState([]);
    const [claims, setClaims] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const metricsRes = await api.get("/api/metrics?tenant=default");
                setChartData(metricsRes.data);

                const claimsRes = await api.get("api/claims?tenant=default");
                setClaims(claimsRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="p-8 space-y-8">
            <h1 className="text-2xl font-bold">Validation Dashboard</h1>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="font-semibold mb-4">Claim Counts</h2>
                    <BarChart width={400} height={300} data={chartData}>
                        <XAxis dataKey="category" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="count" fill="#4f46e5" />
                    </BarChart>
                </div>

                <div className="bg-white p-6 rounded-xl shadow">
                    <h2 className="font-semibold mb-4">Paid Amount by Error</h2>
                    <BarChart width={400} height={300} data={chartData}>
                        <XAxis dataKey="category" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="paid" fill="#16a34a" />
                    </BarChart>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
                <h2 className="font-semibold mb-4">Results Table</h2>
                <table className="w-full border-collapse border">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="border p-2">Claim ID</th>
                            <th className="border p-2">Status</th>
                            <th className="border p-2">Error Type</th>
                            <th className="border p-2">Explanation</th>
                            <th className="border p-2">Recommended Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {claims.map((c) => (
                            <tr key={c.claim_id}>
                                <td className="border p-2">{c.claim_id}</td>
                                <td className="border p-2">{c.status}</td>
                                <td className="border p-2">{c.error_type}</td>
                                <td className="border p-2">
                                    <ul className="list-disc ml-4">
                                        {c.error_explanation.map((err, i) => (
                                            <li key={i}>{err}</li>
                                        ))}
                                    </ul>
                                </td>
                                <td className="border p-2">{c.recommended_action}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="text-sm text-gray-500">
                Note: Data shown is for the default tenant. Use the upload page to
                switch tenants.
            </div>
        </div>
        
    );
}
