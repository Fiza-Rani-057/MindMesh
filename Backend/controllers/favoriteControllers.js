const Note = require("../modals/note.js");
const Bookmark = require("../modals/bookmark.js");

// TOGGLE FAVORITE
const toggleFavorite = async (req, res) => {
  try {
    const { type, isFavorite } = req.body;
    const { id } = req.params;

    if (!["note", "bookmark"].includes(type)) {
      return res.status(400).json({
        message: "Type must be note or bookmark",
      });
    }

    if (typeof isFavorite !== "boolean") {
      return res.status(400).json({
        message: "isFavorite must be true or false",
      });
    }

    const Model = type === "note" ? Note : Bookmark;

    const item = await Model.findOneAndUpdate(
      {
        _id: id,
        user: req.user.id,
      },
      {
        $set: { isFavorite },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!item) {
      return res.status(404).json({
        message: `${type} not found`,
      });
    }

    res.status(200).json({
      message: isFavorite
        ? "Added to favorites successfully"
        : "Removed from favorites successfully",
      item,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// GET ALL FAVORITES
const getFavorites = async (req, res) => {
  try {
    const notes = await Note.find({
      user: req.user.id,
      isFavorite: true,
    }).sort({ createdAt: -1 });

    const bookmarks = await Bookmark.find({
      user: req.user.id,
      isFavorite: true,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: notes.length + bookmarks.length,
      notes,
      bookmarks,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  toggleFavorite,
  getFavorites,
};