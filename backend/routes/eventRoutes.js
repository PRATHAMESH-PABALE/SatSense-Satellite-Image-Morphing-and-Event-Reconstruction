const express = require("express");
const router = express.Router();
const {
  getLiveEvents,
  getDemoCities,
  getCityEvents,
  getEventsByLocation,
} = require("../controllers/eventController");
const {
  getCityHistoryInsights,
} = require("../controllers/cityHistoryController");

// Existing live events endpoint (used by other parts of the app)
router.get("/", getLiveEvents);

// New demo dataset endpoints
router.get("/demo-cities", getDemoCities);
router.get("/city/:cityId", getCityEvents);
router.get("/by-location", getEventsByLocation);

// AI-powered historical pattern + prevention suggestions for a city
router.post("/city/:cityId/history-insights", getCityHistoryInsights);

module.exports = router;
