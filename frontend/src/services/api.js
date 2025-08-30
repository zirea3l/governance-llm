import axios from "axios";

//base api
const api = axios.create({
    baseURL: "http://127.0.0.1:8000",
    headers: {
        "Content-Type": "application/json",
    },
});

//fetch datasets from fastAPI
export const sendMessage = async (message) => {
    try {
        const response = await api.post("/chat", {query: message});
        return response.data;
    }
    catch (error) {
        console.error("API error while sending message:", error);
        return { reply: "Error: could not connect to server." };
    }
};

export const fetchDatasets = async () => {
    try {
        const response = await api.get("/datasets");
        return response.data;
    } catch (error) {
        console.error("API error while fetching datasets:", error);
        return[];
    }
;
}
export default api;