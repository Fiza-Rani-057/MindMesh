const Tag = require("../modals/Tag.js");

// CREATE TAG
const createTag = async (req, res) => {
  try {
    const { name, color } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Tag name is required",
      });
    }

    const existingTag = await Tag.findOne({
      name: name.trim(),
      user: req.user.id,
    });

    if (existingTag) {
      return res.status(409).json({
        message: "Tag already exists",
      });
    }

    const tag = await Tag.create({
      name,
      color,
      user: req.user.id,
    });

    res.status(201).json({
      message: "Tag created successfully",
      tag,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL TAGS
const getTags = async (req, res) => {
  try {
    const tags = await Tag.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      count: tags.length,
      tags,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE TAG
const getTag = async (req, res) => {
  try {
    const tag = await Tag.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!tag) {
      return res.status(404).json({
        message: "Tag not found",
      });
    }

    res.status(200).json({ tag });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE TAG
const updateTag = async (req, res) => {
  try {
    const { name, color } = req.body;

    const updates = {};

    if (name !== undefined) {
      if (!name.trim()) {
        return res.status(400).json({
          message: "Tag name cannot be empty",
        });
      }

      updates.name = name.trim();
    }

    if (color !== undefined) {
      updates.color = color;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "Please provide data to update",
      });
    }

    const tag = await Tag.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!tag) {
      return res.status(404).json({
        message: "Tag not found",
      });
    }

    res.status(200).json({
      message: "Tag updated successfully",
      tag,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Tag name already exists",
      });
    }

    res.status(500).json({ message: error.message });
  }
};

// DELETE TAG
const deleteTag = async (req, res) => {
  try {
    const tag = await Tag.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!tag) {
      return res.status(404).json({
        message: "Tag not found",
      });
    }

    res.status(200).json({
      message: "Tag deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createTag,
  getTags,
  getTag,
  updateTag,
  deleteTag,
};