//ECHO is on.

import { Router } from "express";
import { listDatasets } from "../controllers/datasets.controller.js";

const router = Router();

//GET /datasets
router.get("/", (req, res) => {
    const datasets = [
        {
            id: 1,
            name: "Air Quality Index",
            source: "Central Pollution Control Board",
            updated: "2025-08-20",
        },
        {
            id: 2,
            name: "Water Quality Index",
            source: "Ministry of Jal Shakti",
            updated: "2025-08-20",
        },
        {
            id: 3,
            name: "Forest Cover Statistics",
            source: "Forest Survey of India",
            updated: "2025-08-20",
        },
    ];

    res.json({
        success: true,
        count: datasets.length,
        data: datasets,
    });
});

export default router;