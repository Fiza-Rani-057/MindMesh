const express = require("express");
const router = express.Router();

const {
  toggleFavorite,
  getFavorites,
} = require("../controllers/favoriteControllers.js");

const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

router.get("/", getFavorites);
router.patch("/:id", toggleFavorite);

module.exports = router;