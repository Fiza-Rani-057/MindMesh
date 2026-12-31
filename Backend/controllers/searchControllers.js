
const Note = require("../modals/note.js");
const Bookmark = require("../modals/bookmark.js");
const Document = require("../modals/document.js");

// SEARCH ALL
const searchAll = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || !q.trim()) {
      return res.status(400).json({
        message: "Search query is required",
      });
    }

    // Escape special regex characters
    const safeQuery = q.trim().replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    const searchRegex = new RegExp(safeQuery, "i");

    const userFilter = {
      user: req.user.id,
    };

    // Search all three modules together
    const [notes, bookmarks, documents] = await Promise.all([
      Note.find({
        ...userFilter,
        $or: [
          { title: searchRegex },
          { content: searchRegex },
          { tags: searchRegex },
        ],
      }).sort({ createdAt: -1 }),

      Bookmark.find({
        ...userFilter,
        $or: [
          { title: searchRegex },
          { url: searchRegex },
          { description: searchRegex },
          { tags: searchRegex },
        ],
      }).sort({ createdAt: -1 }),

      Document.find({
        ...userFilter,
        $or: [
          { title: searchRegex },
          { fileName: searchRegex },
          { fileType: searchRegex },
          { tags: searchRegex },
        ],
      }).sort({ createdAt: -1 }),
    ]);

    res.status(200).json({
      message: "Search results fetched successfully",
      query: q,
      count: notes.length + bookmarks.length + documents.length,
      results: {
        notes,
        bookmarks,
        documents,
      },
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { searchAll };
