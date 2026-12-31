
const Note = require("../modals/note.js");
const Bookmark = require("../modals/bookmark.js");
const Document = require("../modals/document.js");
const Collection = require("../modals/Collection.js");
const Tag = require("../modals/Tag.js");
const Activity = require("../modals/activity.js");

// GET USER DASHBOARD STATS
const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const [
      totalNotes,
      totalBookmarks,
      totalDocuments,
      totalCollections,
      totalTags,
      favoriteNotes,
      favoriteBookmarks,
      totalActivities,
      recentActivities,
    ] = await Promise.all([
      Note.countDocuments({ user: userId }),
      Bookmark.countDocuments({ user: userId }),
      Document.countDocuments({ user: userId }),
      Collection.countDocuments({ user: userId }),
      Tag.countDocuments({ user: userId }),
      Note.countDocuments({ user: userId, isFavorite: true }),
      Bookmark.countDocuments({ user: userId, isFavorite: true }),
      Activity.countDocuments({ user: userId }),
      Activity.find({ user: userId })
        .sort({ createdAt: -1 })
        .limit(5),
    ]);

    res.status(200).json({
      message: "Dashboard stats fetched successfully",

      stats: {
        totalNotes,
        totalBookmarks,
        totalDocuments,
        totalCollections,
        totalTags,
        totalFavorites: favoriteNotes + favoriteBookmarks,
        totalActivities,
      },

      recentActivities,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { getDashboardStats };
