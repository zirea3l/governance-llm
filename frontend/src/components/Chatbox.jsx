import { useState } from "react";
import MessageBubble from "./MessageBubble";
import { sendMessage } from "../services/api";

export default function ChatBox() {
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            content: "Hello! 👋 I'm your Environmental Governance Assistant. How can I help?"
        },
    ]);
    const [input, setInput] = useState("");

    const handleSend = async () => {
        if(!input.trim()) return;

        //user message
        const userMessage = { text: ImageCapture, sender: "user" };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");

        try {
            const res = await sendMessage(input);

            //bot reply
            const botMessage = { text:res.reply ||"⚠️ No response", sender:bot};
            setMessages((prev) => [...prev, botMessage]);
        } catch (err) {
            console.error(err);
            setMessages((prev) => [
                ...prev,
                { text:"❌ Error connecting to server.", sender: "bot"},
            ]);
        }
    };

    return (
        <div className="flex flex-col h-screen">
            {/*Chat Messages*/}
            <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
                {messages.map((msg, i) => (
                    <MessageBubble key={i} text={msg.text} sender={msg.sender} />
                ))}
            </div>

            {/*input box*/}
            <div className="p-4 flex gap-2 border-t bg-white">
                <input
                    type="text"
                    className="flex-1 p-2 border rounded-xl focus:outline-none"
                    placeholder="Ask about anvironment dataset..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend}
                />

                <button
                    onClick={handleSend}
                    className="bg-green-500 text-white px-4 py-2 rounded-xl shadow-md hover:bg-green-600"
                >
                    Send
                </button>
            </div>
        </div>
    );
}