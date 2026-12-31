const express = require("express");
const router = express.Router();

const {
  uploadDocument,
  getDocuments,
  getDocument,
 updateDocument,
  deleteDocument,
} = require("../controllers/documentController");

const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

router.use(authMiddleware);

router.post("/", upload.single("file"), uploadDocument);

router.get("/", getDocuments);

router.get("/:id", getDocument);

router.delete("/:id", deleteDocument);

router.put("/:id", updateDocument);

module.exports = router;