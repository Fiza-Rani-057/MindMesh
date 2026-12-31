
const express = require("express");
const router = express.Router();

const {
  getProfile,
  updateProfile,
} = require("../controllers/ProfileControllers.js");

const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

router.get("/", getProfile);
router.put("/", updateProfile);

module.exports = router;
