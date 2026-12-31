const express = require("express");
const router = express.Router();

const {
  exportNotes,
  exportBookmarks,
  exportDocuments,
  exportCollections,
  exportAllData,
} = require("../controllers/exportControllers.js");

const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

router.get("/notes", exportNotes);
router.get("/bookmarks", exportBookmarks);
router.get("/documents", exportDocuments);
router.get("/collections", exportCollections);
router.get("/all", exportAllData);

module.exports = router;