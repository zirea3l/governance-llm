//ECHO is on.

import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function fetchDatasets() {
    const file = path.join(__dirname, "..", "data", "datasets.json");
    const text = await fs.readFile(file, "utf-8");
    return JSON.parse(text);
}