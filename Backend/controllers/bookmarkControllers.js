

const Bookmark = require("../modals/bookmark.js");
const Collection = require("../modals/Collection.js");
const Activity = require("../modals/activity.js");

// CREATE BOOKMARK
const createBookmark = async (req, res) => {
  try {
    const { title, url, description, tags, collectionId } = req.body;

    if (!title || !url) {
      return res.status(400).json({
        message: "Title and URL are required",
      });
    }

    if (collectionId) {
      const existingCollection = await Collection.findOne({
        _id: collectionId,
        user: req.user.id,
      });

      if (!existingCollection) {
        return res.status(404).json({
          message: "Collection not found",
        });
      }
    }

    const bookmark = await Bookmark.create({
      title,
      url,
      description,
      tags,
      collectionId: collectionId || null,
      user: req.user.id,
    });

    await Activity.create({
      user: req.user.id,
      action: "created",
      itemType: "bookmark",
      title: bookmark.title,
    });

    res.status(201).json({
      message: "Bookmark created successfully",
      bookmark,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL BOOKMARKS
const getBookmarks = async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({
      user: req.user.id,
    })
      .populate("collectionId", "name color")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: bookmarks.length,
      bookmarks,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE BOOKMARK
const getBookmark = async (req, res) => {
  try {
    const bookmark = await Bookmark.findOne({
      _id: req.params.id,
      user: req.user.id,
    }).populate("collectionId", "name color");

    if (!bookmark) {
      return res.status(404).json({
        message: "Bookmark not found",
      });
    }

    res.status(200).json({ bookmark });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE BOOKMARK
const updateBookmark = async (req, res) => {
  try {
    const { title, url, description, tags, isFavorite, collectionId } = req.body;

    const updates = {};

    if (title !== undefined) updates.title = title;
    if (url !== undefined) updates.url = url;
    if (description !== undefined) updates.description = description;
    if (tags !== undefined) updates.tags = tags;
    if (isFavorite !== undefined) updates.isFavorite = isFavorite;

    if (collectionId !== undefined) {
      if (collectionId === null || collectionId === "") {
        updates.collectionId = null;
      } else {
        const existingCollection = await Collection.findOne({
          _id: collectionId,
          user: req.user.id,
        });

        if (!existingCollection) {
          return res.status(404).json({
            message: "Collection not found",
          });
        }

        updates.collectionId = collectionId;
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "Please provide data to update",
      });
    }

    const bookmark = await Bookmark.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      { $set: updates },
      { new: true, runValidators: true }
    ).populate("collectionId", "name color");

    if (!bookmark) {
      return res.status(404).json({
        message: "Bookmark not found",
      });
    }

    await Activity.create({
      user: req.user.id,
      action: "updated",
      itemType: "bookmark",
      title: bookmark.title,
    });

    res.status(200).json({
      message: "Bookmark updated successfully",
      bookmark,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE BOOKMARK
const deleteBookmark = async (req, res) => {
  try {
    const bookmark = await Bookmark.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!bookmark) {
      return res.status(404).json({
        message: "Bookmark not found",
      });
    }

    await Activity.create({
      user: req.user.id,
      action: "deleted",
      itemType: "bookmark",
      title: bookmark.title,
    });

    res.status(200).json({
      message: "Bookmark deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBookmark,
  getBookmarks,
  getBookmark,
  updateBookmark,
  deleteBookmark,
};
