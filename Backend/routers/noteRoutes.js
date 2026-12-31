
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
  linkNotes,
unlinkNotes,
getLinkedNotes,
} = require("../controllers/noteControllers");

const authMiddleware = require("../middleware/authMiddleware");

// All routes protected
router.use(authMiddleware);

// Create Note
router.post("/", createNote);

// Get Archived Notes (must be before /:id)
router.get("/archived", getArchivedNotes);

// Get All Notes
router.get("/", getNotes);

// Related Notes
router.get("/:id/related", getRelatedNotes);

// Archive Note
router.patch("/:id/archive", archiveNote);

// Restore Note
router.patch("/:id/restore", restoreNote);

// Get Single Note
router.get("/:id", getNote);

// Update Note
router.put("/:id", updateNote);

// Delete Note
router.delete("/:id", deleteNote);
// Manual Note Linking
router.post("/:id/links/:relatedId", linkNotes);
router.delete("/:id/links/:relatedId", unlinkNotes);
router.get("/:id/links", getLinkedNotes);
module.exports = router;
