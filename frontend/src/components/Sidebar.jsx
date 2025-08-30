import { useState } from "react";

function Sidebar() {
    const [active, setActive] = useState("chat");

    const menuItems = [
        {id: "chat", label: "💬 Chat"},
        {id: "air", label: "🌫️ Air Qualityt"},
        {id: "water", label: "💧 Water Quality"},
        {id: "geo", label: "🗺️ Geo Tools"},
        {id: "reports", label: "📑 Reports"},
    ];

    return (
        <aside className="w-60 bg-gray-100 border-r h-screen p-4 flex flex-col shadow-md">
            <h2 className="text-lg font-bold mb-6 text-green-700">IEGC Tools</h2>

            <nav className="flex flex-col space-y-3">
                {menuItems.map((item) => (
                    <button
                    key = {item.id}
                    onClick = {() => setActive(item.id)}
                    className={`text-left px-3 py-2 rounded-md transition ${
                        active === item.id
                        ? "bg-green-600 text-white shadow"
                        : "hover:bg-green-100"
                    }`}
                    >
                        {item.label}
                    </button>
                ))}
            </nav>

            <div className="mt-auto pt-6 text-sm text-gray-500 border-t">
                ⚡ Powered by IEGC
            </div>
        </aside>
    );
}

export default Sidebar;