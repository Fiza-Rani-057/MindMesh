const express = require("express");
const router = express.Router();

const {
  getAdminStats,
  getAllUsers,
  getSingleUser,
  deleteUser,
  updateUserRole,
  getAllNotes,
  deleteAnyNote,
  getAllBookmarks,
  deleteAnyBookmark,
  getAllDocuments,
  deleteAnyDocument,
  getAllCollections,
  deleteAnyCollection,
  getAllTags,
  deleteAnyTag,
  getAllActivities,
  deleteAnyActivity,
} = require("../controllers/adminControllers.js");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware.js");
router.use(authMiddleware);
router.use(adminMiddleware);

router.get("/stats", getAdminStats);

router.get("/users", getAllUsers);
router.get("/users/:id", getSingleUser);
router.delete("/users/:id", deleteUser);
router.patch("/users/:id/role", updateUserRole);

router.get("/notes", getAllNotes);
router.delete("/notes/:id", deleteAnyNote);

router.get("/bookmarks", getAllBookmarks);
router.delete("/bookmarks/:id", deleteAnyBookmark);

router.get("/documents", getAllDocuments);
router.delete("/documents/:id", deleteAnyDocument);

router.get("/collections", getAllCollections);
router.delete("/collections/:id", deleteAnyCollection);

router.get("/tags", getAllTags);
router.delete("/tags/:id", deleteAnyTag);

router.get("/activities", getAllActivities);
router.delete("/activities/:id", deleteAnyActivity);
module.exports = router;
