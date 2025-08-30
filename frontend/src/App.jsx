import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Chat from "./pages/Chat"; // move your chatbot UI here

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-gray-50">
        {/* Header */}
        <header className="bg-green-700 text-white p-4 text-center font-semibold shadow">
          🌍 Intelligent Environmental Governance System
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/chat" element={<Chat />} /> {/* Chat renders ChatBox*/}
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
