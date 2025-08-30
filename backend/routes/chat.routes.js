//ECHO is on.

import { Router } from "express";
import { chatHandler } from "../controllers/chat.controller.js";

const router = Router();

//POST /chat
router.post("/", chatHandler);

export default router;