
const express = require("express");
const router = express.Router();

const {
  getDashboardStats,
} = require("../controllers/dashboardControllers.js");

const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

router.get("/stats", getDashboardStats);

module.exports = router;
