const express = require("express");
const router = express.Router();

const {
  createNote,
  getNotes,
  getNote,
  updateNote,
  deleteNote,
  getRelatedNotes,
  archiveNote,
  getArchivedNotes,
  restoreNote,
} = require("../controllers/noteControllers");

const authMiddleware = require("../middleware/authMiddleware");

// All routes are protected
router.use(authMiddleware);

// Create Note
router.post("/", createNote);

// Get All Notes
router.get("/", getNotes);

// Get Single Note
router.get("/:id", getNote);

// Update Note
router.put("/:id", updateNote);

// Delete Note
router.delete("/:id", deleteNote);

router.patch("/:id/archive", archiveNote);
router.get("/archived", getArchivedNotes);
router.patch("/:id/restore", restoreNote);
router.get("/:id/related", authMiddleware, getRelatedNotes);
module.exports = router;
