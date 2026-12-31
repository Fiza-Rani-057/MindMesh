
const Note = require("../modals/note.js");
const Collection = require("../modals/Collection.js");
const Activity = require("../modals/activity.js");

// CREATE NOTE
const createNote = async (req, res) => {
  try {
    const { title, content, tags, collectionId } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required",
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

    const note = await Note.create({
      title,
      content,
      tags,
      collectionId: collectionId || null,
      user: req.user.id,
    });

    await Activity.create({
      user: req.user.id,
      action: "created",
      itemType: "note",
      title: note.title,
    });

    res.status(201).json({
      message: "Note created successfully",
      note,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL ACTIVE NOTES
const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({
      user: req.user.id,
      isArchived: { $ne: true },
    })
      .populate("collectionId", "name color")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: notes.length,
      notes,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE NOTE
const getNote = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user.id,
      isArchived: { $ne: true },
    }).populate("collectionId", "name color");

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.status(200).json({ note });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE NOTE
const updateNote = async (req, res) => {
  try {
    const { title, content, tags, isFavorite, collectionId } = req.body;

    const updates = {};

    if (title !== undefined) updates.title = title;
    if (content !== undefined) updates.content = content;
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

    const note = await Note.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
        isArchived: { $ne: true },
      },
      { $set: updates },
      { new: true, runValidators: true }
    ).populate("collectionId", "name color");

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    await Activity.create({
      user: req.user.id,
      action: "updated",
      itemType: "note",
      title: note.title,
    });

    res.status(200).json({
      message: "Note updated successfully",
      note,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE NOTE
const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    await Activity.create({
      user: req.user.id,
      action: "deleted",
      itemType: "note",
      title: note.title,
    });

    res.status(200).json({
      message: "Note deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ARCHIVE NOTE
const archiveNote = async (req, res) => {
  try {
    const note = await Note.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
        isArchived: { $ne: true },
      },
      {
        $set: {
          isArchived: true,
          archivedAt: new Date(),
        },
      },
      { new: true }
    );

    if (!note) {
      return res.status(404).json({
        message: "Active note not found",
      });
    }

    await Activity.create({
      user: req.user.id,
      action: "archived",
      itemType: "note",
      title: note.title,
    });

    res.status(200).json({
      message: "Note archived successfully",
      note,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ARCHIVED NOTES
const getArchivedNotes = async (req, res) => {
  try {
    const notes = await Note.find({
      user: req.user.id,
      isArchived: true,
    })
      .populate("collectionId", "name color")
      .sort({ archivedAt: -1 });

    res.status(200).json({
      count: notes.length,
      notes,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// RESTORE NOTE
const restoreNote = async (req, res) => {
  try {
    const note = await Note.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
        isArchived: true,
      },
      {
        $set: {
          isArchived: false,
          archivedAt: null,
        },
      },
      { new: true }
    );

    if (!note) {
      return res.status(404).json({
        message: "Archived note not found",
      });
    }

    await Activity.create({
      user: req.user.id,
      action: "restored",
      itemType: "note",
      title: note.title,
    });

    res.status(200).json({
      message: "Note restored successfully",
      note,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// RELATED NOTES
const getRelatedNotes = async (req, res) => {
  try {
    const { id } = req.params;

    const currentNote = await Note.findOne({
      _id: id,
      user: req.user.id,
      isArchived: { $ne: true },
    });

    if (!currentNote) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    const conditions = [];

    if (currentNote.tags && currentNote.tags.length > 0) {
      conditions.push({
        tags: { $in: currentNote.tags },
      });
    }

    if (currentNote.collectionId) {
      conditions.push({
        collectionId: currentNote.collectionId,
      });
    }

    if (conditions.length === 0) {
      return res.status(200).json({
        message: "No related notes found",
        count: 0,
        relatedNotes: [],
      });
    }

    const relatedNotes = await Note.find({
      user: req.user.id,
      _id: { $ne: currentNote._id },
      isArchived: { $ne: true },
      $or: conditions,
    })
      .populate("collectionId", "name color")
      .sort({ updatedAt: -1 });

    res.status(200).json({
      message: "Related notes fetched successfully",
      count: relatedNotes.length,
      relatedNotes,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// LINK NOTES
const linkNotes = async (req, res) => {
  try {
    const { id, relatedId } = req.params;

    if (id === relatedId) {
      return res.status(400).json({
        message: "A note cannot be linked to itself",
      });
    }

    const note = await Note.findOne({
      _id: id,
      user: req.user.id,
      isArchived: { $ne: true },
    });

    const relatedNote = await Note.findOne({
      _id: relatedId,
      user: req.user.id,
      isArchived: { $ne: true },
    });

    if (!note || !relatedNote) {
      return res.status(404).json({
        message: "Note or related note not found",
      });
    }

    await Note.findByIdAndUpdate(id, {
      $addToSet: { relatedNotes: relatedId },
    });

    await Note.findByIdAndUpdate(relatedId, {
      $addToSet: { relatedNotes: id },
    });

    const updatedNote = await Note.findById(id)
      .populate("relatedNotes", "title content tags");

    res.status(200).json({
      message: "Notes linked successfully",
      note: updatedNote,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UNLINK NOTES
const unlinkNotes = async (req, res) => {
  try {
    const { id, relatedId } = req.params;

    const note = await Note.findOne({
      _id: id,
      user: req.user.id,
    });

    const relatedNote = await Note.findOne({
      _id: relatedId,
      user: req.user.id,
    });

    if (!note || !relatedNote) {
      return res.status(404).json({
        message: "Note or related note not found",
      });
    }

    await Note.findByIdAndUpdate(id, {
      $pull: { relatedNotes: relatedId },
    });

    await Note.findByIdAndUpdate(relatedId, {
      $pull: { relatedNotes: id },
    });

    res.status(200).json({
      message: "Notes unlinked successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET MANUALLY LINKED NOTES
const getLinkedNotes = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.user.id,
      isArchived: { $ne: true },
    }).populate({
      path: "relatedNotes",
      match: {
        user: req.user.id,
        isArchived: { $ne: true },
      },
      select: "title content tags collectionId",
      populate: {
        path: "collectionId",
        select: "name color",
      },
    });

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.status(200).json({
      count: note.relatedNotes.length,
      linkedNotes: note.relatedNotes,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// EXPORT CONTROLLERS
module.exports = {
  createNote,
  getNotes,
  getNote,
  updateNote,
  deleteNote,
  getRelatedNotes,
  archiveNote,
  getArchivedNotes,
  restoreNote,
  linkNotes,
  unlinkNotes,
  getLinkedNotes,
};