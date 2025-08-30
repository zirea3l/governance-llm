import { useEffect, useState } from "react";
import { fetchDatasets } from "../services/api";

export default function Dashboard() {
    const [datasets, setDatasets] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await fetchDatasets();
                setDatasets(data);
            } catch (err) {
                console.error("Error fetching datasets:", err);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    return (
        <div className="p-6 space-y-6">
            {/* Page Title */}
            <h1 className="text-2xl font-bold text-gray-800">
                📊 Environmental Dashboard
            </h1>

            {/* Datasets Section */}
            <section className="bg-white shadow rounded-2xl p-4">
                <h2 className="text-xl font-semibold mb-3">Available Datasets</h2>
                {loading ? (
                    <p className="text-gray-500">Loading datasets...</p>
                ) : datasets.length === 0 ? (
                    <p className="text-gray-500">No datasets available.</p>
                ) : (
                    <ul className="divide-y divide-gray-200">
                        {datasets.map((dataset, idx) => (
                            <li key={idx} className="py-2">
                                <span className="font-medium text-gray-700">{dataset.name}</span>
                                <span className="text-sm text-gray-500 ml-2">
                                    ({dataset.type})
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            {/* Ontology Tools Section */}
            <section className="bg-white shadow rounded-2xl p-4">
                <h2 className="text-xl font-semibold mb-3">Ontology Tools</h2>
                <p className="text-gray-600">
                    Manage environmental ontologies to link datasets and improve insights.
                </p>
                <button className="mt-3 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                    Open Ontology Manager
                </button>
            </section>

            {/* Analytics Section */}
            <section className="bg-white shadow rounded-2xl p-4">
                <h2 className="text-xl font-semibold mb-3">Analytics</h2>
                <p className="text-gray-600">
                    Charts and insights about environmental practices will appear here.
                </p>
                <div className="h-40 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                    [Analytics Placeholder]
                </div>
            </section>
        </div>
    );
}
