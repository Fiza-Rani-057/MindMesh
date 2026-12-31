const express = require("express");
const router = express.Router();

const {
  createBookmark,
  getBookmarks,
  getBookmark,
  updateBookmark,
  deleteBookmark,
} = require("../controllers/bookmarkControllers.js");

const authMiddleware = require("../middleware/authMiddleware");

// All routes protected
router.use(authMiddleware);

// Create
router.post("/", createBookmark);

// Get All
router.get("/", getBookmarks);

// Get Single
router.get("/:id", getBookmark);

// Update
router.put("/:id", updateBookmark);

// Delete
router.delete("/:id", deleteBookmark);

module.exports = router;