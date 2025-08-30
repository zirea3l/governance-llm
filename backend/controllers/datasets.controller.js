//ECHO is on.

import { fetchDatasets } from "../services/datasets.service.js";

export async function listDatasets(req, res, next) {
    try {
        const data= await fetchDatasets();
        res.json(data);
    }
    catch(err) {
        next(err);
    }
}