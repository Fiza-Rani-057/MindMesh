const express = require("express");
const router = express.Router();

const {
  getAdminStats,
  getAllUsers,
  deleteAnyNote,
  deleteUser,
  updateUserRole,
  getSingleUser,
  getAllNotes,
} = require("../controllers/adminControllers.js");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware.js");

router.use(authMiddleware);
router.use(adminMiddleware);

router.get("/stats", getAdminStats);
router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);
router.patch("/users/:id/role", updateUserRole);
router.get("/users/:id", getSingleUser);
router.get("/notes", getAllNotes);
router.delete("/notes/:id", deleteAnyNote);
module.exports = router;
