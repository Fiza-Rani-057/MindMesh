
const Journal = require("../modals/journal.js");
const Activity = require("../modals/activity.js");

// CREATE JOURNAL
const createJournal = async (req, res) => {
  try {
    const { title, content, date, mood, tags } = req.body;

    if (!content) {
      return res.status(400).json({
        message: "Journal content is required",
      });
    }

    const journal = await Journal.create({
      title,
      content,
      date: date || Date.now(),
      mood,
      tags,
      user: req.user.id,
    });

    await Activity.create({
      user: req.user.id,
      action: "created",
      itemType: "journal",
      title: journal.title,
    });

    res.status(201).json({
      message: "Journal created successfully",
      journal,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL JOURNALS
const getJournals = async (req, res) => {
  try {
    const filter = {
      user: req.user.id,
    };

    if (req.query.date) {
      const start = new Date(req.query.date);
      if (isNaN(start.getTime())) {
        return res.status(400).json({
          message: "Invalid date",
        });
      }

      const end = new Date(start);
      end.setDate(end.getDate() + 1);

      filter.date = {
        $gte: start,
        $lt: end,
      };
    }

    if (req.query.from || req.query.to) {
      filter.date = {};

      if (req.query.from) {
        const from = new Date(req.query.from);
        if (isNaN(from.getTime())) {
          return res.status(400).json({
            message: "Invalid from date",
          });
        }
        filter.date.$gte = from;
      }

      if (req.query.to) {
        const to = new Date(req.query.to);
        if (isNaN(to.getTime())) {
          return res.status(400).json({
            message: "Invalid to date",
          });
        }
        to.setDate(to.getDate() + 1);
        filter.date.$lt = to;
      }
    }

    const journals = await Journal.find(filter).sort({
      date: -1,
    });

    res.status(200).json({
      count: journals.length,
      journals,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET SINGLE JOURNAL
const getJournal = async (req, res) => {
  try {
    const journal = await Journal.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!journal) {
      return res.status(404).json({
        message: "Journal entry not found",
      });
    }

    res.status(200).json({
      journal,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE JOURNAL
const updateJournal = async (req, res) => {
  try {
    const { title, content, date, mood, tags } = req.body;

    const updates = {};

    if (title !== undefined) updates.title = title;
    if (content !== undefined) updates.content = content;
    if (date !== undefined) updates.date = date;
    if (mood !== undefined) updates.mood = mood;
    if (tags !== undefined) updates.tags = tags;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "Please provide data to update",
      });
    }

    const journal = await Journal.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      { $set: updates },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!journal) {
      return res.status(404).json({
        message: "Journal entry not found",
      });
    }

    await Activity.create({
      user: req.user.id,
      action: "updated",
      itemType: "journal",
      title: journal.title,
    });

    res.status(200).json({
      message: "Journal updated successfully",
      journal,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE JOURNAL
const deleteJournal = async (req, res) => {
  try {
    const journal = await Journal.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!journal) {
      return res.status(404).json({
        message: "Journal entry not found",
      });
    }

    await Activity.create({
      user: req.user.id,
      action: "deleted",
      itemType: "journal",
      title: journal.title,
    });

    res.status(200).json({
      message: "Journal deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createJournal,
  getJournals,
  getJournal,
  updateJournal,
  deleteJournal,
};
