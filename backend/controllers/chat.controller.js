//ECHO is on.

import { getChatReply } from "../services/chat.service.js";

export async function chatHandler(req, res, next) {
    try {
        const { query } = req.body || {};
        if(!query || typeof query !== "string") {
            return res.status(400).json({ error: true, message: "Body must include { query: string }" });
        }

        const reply = await getChatReply(query);
        res.json({ reply });
        }
        catch(err) {
            next(err);
        }
}