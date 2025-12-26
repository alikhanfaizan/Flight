import express from "express";
import {
  getRouteList,
  getRouteSummary,
  getRouteTrends
} from "../controllers/routeController.js";
import { validateDateRange } from "../middlewares/validateRequest.js";

const router = express.Router();

router.get("/route-list", getRouteList);
router.get("/route/:route_id/summary", validateDateRange, getRouteSummary);
router.get("/route/:route_id/trends", validateDateRange, getRouteTrends);

export default router;
