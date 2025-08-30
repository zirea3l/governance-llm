import { Link } from "react-router-dom";
export default function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white flex flex-col">
            {/* Navbar */}
            <header className="flex justify-between items-center px-8 py-4 border-b border-gray-700">
                <h1 className="text-2xl font-bold trcking-wide">
                    🌍 Governance<span className="text-green-400">AI</span>
                </h1>
                <nav className="space-x-6 text-lg">
                    <Link to = "/" className="hover:text-green-400 transition">
                        Home
                    </Link>
                    <Link to = "/dashboard" className="hover:text-green-400 transition">
                        Dashboard
                    </Link>
                    <Link to = "/chatbot" className="hover:text-green-400 transition">
                        Chatbot
                    </Link>
                </nav>
            </header>

            {/* Hero Section */}
            <main className="flex-1 flex flex-col justify-center items-center text-center px-6">
                <h2 className="text-4xl md:text-6xl font-extrabold mb-6">
                    Intelligent Enivornmental <span className="text-green-400">Governance Chatbot</span>
                </h2>

                <p className="max-w-2xl text-lg md:text-xl text-gray-300 mb-8">
                    Empowering local administration with AI-driven insights, open datasets,
                    and ontology-based tools to improve environmental practices.
                </p>

                {/* Buttons */}
                <div className="flex space-x-6">
                    <Link
                        to="/dashboard"
                        className="px-6 py-3 bg-green-500 text-black font-semibold rounded-xl shadow-md hover:bg-green-400 transition"
                        >
                            Go to Dashboard
                        </Link>
                        <Link
                            to="/chatbot"
                            className="px-6 py-3 bg-gray-800 border border-gray-600 rounded-xl font-semibold hover:bg-gray-700 transition"
                        >
                            Try Chatbot
                        </Link>
                </div>
            </main>

            {/* Footer */}
            <footer className="text-center py-4 border-t border-gray-700 text-gray-400 text-sm">
                © {new Date().getFullYear()} GovernanceAI. All Rights Reserved.
            </footer>
        </div>

    );
}