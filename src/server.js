import express from "express";
import { lateParcels, loadDay } from "./parcels.js";

const parcels = loadDay();
const app = express();
app.get("/late", (_req, res) => res.json(lateParcels(parcels, new Date().toTimeString().slice(0, 5))));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Delivery tracker on http://localhost:${port}/late`));
