const Document = require("../modals/document.js");
const Collection = require("../modals/Collection.js");
const Activity = require("../modals/activity.js");
const fs = require("fs");
const path = require("path");

// UPLOAD DOCUMENT
const uploadDocument = async (req, res) => {
  try {
    const { title, tags, collectionId } = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a document",
      });
    }

    // CHECK COLLECTION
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

    const document = await Document.create({
      title: title || req.file.originalname,
      fileName: req.file.originalname,
      filePath: `/uploads/${req.file.filename}`,
      fileType: req.file.mimetype,
      fileSize: req.file.size,
      tags: tags ? JSON.parse(tags) : [],
      collectionId: collectionId || null,
      user: req.user.id,
    });

    await Activity.create({
      user: req.user.id,
      action: "uploaded",
      itemType: "document",
      title: document.title,
    });

    res.status(201).json({
      message: "Document uploaded successfully",
      document,
    });
  } catch (error) {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlink(req.file.path, () => {});
    }

    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL DOCUMENTS
const getDocuments = async (req, res) => {
  try {
    const documents = await Document.find({
      user: req.user.id,
    })
      .populate("collectionId", "name color")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: documents.length,
      documents,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE DOCUMENT
const getDocument = async (req, res) => {
  try {
    const document = await Document.findOne({
      _id: req.params.id,
      user: req.user.id,
    }).populate("collectionId", "name color");

    if (!document) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    res.status(200).json({ document });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE DOCUMENT
const updateDocument = async (req, res) => {
  try {
    const { title, tags, collectionId } = req.body;
    const updates = {};

    if (title !== undefined) {
      updates.title = title;
    }

    if (tags !== undefined) {
      if (!Array.isArray(tags)) {
        return res.status(400).json({
          message: "Tags must be an array",
        });
      }

      updates.tags = tags;
    }

    // UPDATE COLLECTION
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

    const document = await Document.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      { $set: updates },
      { new: true, runValidators: true }
    ).populate("collectionId", "name color");

    if (!document) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    await Activity.create({
      user: req.user.id,
      action: "updated",
      itemType: "document",
      title: document.title,
    });

    res.status(200).json({
      message: "Document updated successfully",
      document,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE DOCUMENT
const deleteDocument = async (req, res) => {
  try {
    const document = await Document.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!document) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    const filePath = path.join(
      __dirname,
      "../",
      document.filePath.replace(/^\/+/, "")
    );

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await Activity.create({
      user: req.user.id,
      action: "deleted",
      itemType: "document",
      title: document.title,
    });

    res.status(200).json({
      message: "Document deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  uploadDocument,
  getDocuments,
  getDocument,
  deleteDocument,
  updateDocument,
};
