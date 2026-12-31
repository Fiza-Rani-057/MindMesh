const Collection = require("../modals/Collection.js");

// CREATE COLLECTION
const createCollection = async (req, res) => {
  try {
    const { name, description, color } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Collection name is required",
      });
    }

    const collection = await Collection.create({
      name,
      description,
      color,
      user: req.user.id,
    });

    res.status(201).json({
      message: "Collection created successfully",
      collection,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL COLLECTIONS
const getCollections = async (req, res) => {
  try {
    const collections = await Collection.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: collections.length,
      collections,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE COLLECTION
const getCollection = async (req, res) => {
  try {
    const collection = await Collection.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!collection) {
      return res.status(404).json({
        message: "Collection not found",
      });
    }

    res.status(200).json({ collection });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE COLLECTION
const updateCollection = async (req, res) => {
  try {
    const { name, description, color } = req.body;

    const updates = {};

    if (name !== undefined) updates.name = name;
    if (description !== undefined) updates.description = description;
    if (color !== undefined) updates.color = color;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "Please provide data to update",
      });
    }

    const collection = await Collection.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!collection) {
      return res.status(404).json({
        message: "Collection not found",
      });
    }

    res.status(200).json({
      message: "Collection updated successfully",
      collection,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE COLLECTION
const deleteCollection = async (req, res) => {
  try {
    const collection = await Collection.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!collection) {
      return res.status(404).json({
        message: "Collection not found",
      });
    }

    res.status(200).json({
      message: "Collection deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createCollection,
  getCollections,
  getCollection,
  updateCollection,
  deleteCollection,
};