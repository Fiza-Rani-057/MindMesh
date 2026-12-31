
const express = require("express");
const router = express.Router();

const { getKnowledgeGraph } = require("../controllers/knowledgeController.js");
const authMiddleware = require("../middleware/authMiddleware.js");

router.get("/", authMiddleware, getKnowledgeGraph);

module.exports = router;
