const express = require("express");
const router = express.Router();

const {
  createTag,
  getTags,
  getTag,
  updateTag,
  deleteTag,
} = require("../controllers/tagControllers.js");

const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

router.post("/", createTag);
router.get("/", getTags);
router.get("/:id", getTag);
router.put("/:id", updateTag);
router.delete("/:id", deleteTag);

module.exports = router;