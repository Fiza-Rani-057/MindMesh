
const express = require("express");
const router = express.Router();

const {
  createJournal,
  getJournals,
  getJournal,
  updateJournal,
  deleteJournal,
} = require("../controllers/journalController");

const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

router.post("/", createJournal);
router.get("/", getJournals);
router.get("/:id", getJournal);
router.put("/:id", updateJournal);
router.delete("/:id", deleteJournal);

module.exports = router;
