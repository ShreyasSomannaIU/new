import express from "express";
import { getFilteredBuses } from "../controllers/bus.controller.js";

const router = express.Router();

// GET /api/buses?from=CityA&to=CityB
router.get("/filter", getFilteredBuses);

export default router;
