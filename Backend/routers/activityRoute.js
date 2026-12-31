const express = require("express");
const router = express.Router();

const {
  createActivity,
  getActivities,
  deleteActivity,
} = require("../controllers/activityController");

const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

router.post("/", createActivity);
router.get("/", getActivities);
router.delete("/:id", deleteActivity);

module.exports = router;
