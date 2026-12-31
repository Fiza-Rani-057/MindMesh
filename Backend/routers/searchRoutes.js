
const express = require("express");
const router = express.Router();

const { searchAll } = require("../controllers/searchControllers.js");
const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

router.get("/", searchAll);

module.exports = router;
