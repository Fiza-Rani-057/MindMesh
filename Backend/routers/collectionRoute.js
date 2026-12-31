const express = require("express");
const router = express.Router();

const {
  createCollection,
  getCollections,
  getCollection,
  updateCollection,
  deleteCollection,
} = require("../controllers/collectionControllers.js");

const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

router.post("/", createCollection);
router.get("/", getCollections);
router.get("/:id", getCollection);
router.put("/:id", updateCollection);
router.delete("/:id", deleteCollection);

module.exports = router;