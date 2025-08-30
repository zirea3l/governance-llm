export default function MessageBubble({ text, sender}) {
    const isBot = sender === "bot";
    return (
        <div className = {`flex ${isBot ? "justify-start" : "justify-end"} mb-2`}>
            <div 
                className={`px-4 py-2 rounded-2xl shadow-md max-w-[70%] ${
                    isBot ? "bg-green-100 text-gray-800" : "bg-blue-500 text-white"
                }`}
            >
            {text}
            </div>
        </div>
    );
}