const Note = require("../modals/note");
const Bookmark = require("../modals/bookmark");
const Document = require("../modals/document");
const Collection = require("../modals/Collection");

// CSV HELPER
const convertToCSV = (data) => {
  if (!data.length) return "";

  const headers = Object.keys(data[0]);

  const escapeCSV = (value) => {
    if (value === null || value === undefined) return "";

    if (typeof value === "object") {
      value = JSON.stringify(value);
    }

    return `"${String(value).replace(/"/g, '""')}"`;
  };

  const rows = data.map((item) =>
    headers.map((header) => escapeCSV(item[header])).join(",")
  );

  return [headers.join(","), ...rows].join("\n");
};

// EXPORT NOTES
const exportNotes = async (req, res) => {
  try {
    const { format = "json" } = req.query;

    const notes = await Note.find({ user: req.user._id })
      .populate("collectionId", "name color")
      .lean();

    if (format === "csv") {
      const csv = convertToCSV(notes);

      res.header("Content-Type", "text/csv");
      res.attachment("mindmesh-notes.csv");

      return res.send(csv);
    }

    if (format !== "json") {
      return res.status(400).json({
        message: "Invalid format. Use json or csv.",
      });
    }

    res.header("Content-Type", "application/json");
    res.attachment("mindmesh-notes.json");

    return res.json(notes);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// EXPORT BOOKMARKS
const exportBookmarks = async (req, res) => {
  try {
    const { format = "json" } = req.query;

    const bookmarks = await Bookmark.find({ user: req.user._id })
      .populate("collectionId", "name color")
      .lean();

    if (format === "csv") {
      res.header("Content-Type", "text/csv");
      res.attachment("mindmesh-bookmarks.csv");
      return res.send(convertToCSV(bookmarks));
    }

    if (format !== "json") {
      return res.status(400).json({
        message: "Invalid format. Use json or csv.",
      });
    }

    res.header("Content-Type", "application/json");
    res.attachment("mindmesh-bookmarks.json");
    return res.json(bookmarks);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// EXPORT DOCUMENTS
const exportDocuments = async (req, res) => {
  try {
    const { format = "json" } = req.query;

    const documents = await Document.find({ user: req.user._id })
      .populate("collectionId", "name color")
      .lean();

    if (format === "csv") {
      res.header("Content-Type", "text/csv");
      res.attachment("mindmesh-documents.csv");
      return res.send(convertToCSV(documents));
    }

    if (format !== "json") {
      return res.status(400).json({
        message: "Invalid format. Use json or csv.",
      });
    }

    res.header("Content-Type", "application/json");
    res.attachment("mindmesh-documents.json");
    return res.json(documents);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// EXPORT COLLECTIONS
const exportCollections = async (req, res) => {
  try {
    const { format = "json" } = req.query;

    const collections = await Collection.find({
      user: req.user._id,
    }).lean();

    if (format === "csv") {
      res.header("Content-Type", "text/csv");
      res.attachment("mindmesh-collections.csv");
      return res.send(convertToCSV(collections));
    }

    if (format !== "json") {
      return res.status(400).json({
        message: "Invalid format. Use json or csv.",
      });
    }

    res.header("Content-Type", "application/json");
    res.attachment("mindmesh-collections.json");
    return res.json(collections);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// EXPORT ALL DATA
const exportAllData = async (req, res) => {
  try {
    const [notes, bookmarks, documents, collections] =
      await Promise.all([
        Note.find({ user: req.user._id })
          .populate("collectionId", "name color")
          .lean(),

        Bookmark.find({ user: req.user._id })
          .populate("collectionId", "name color")
          .lean(),

        Document.find({ user: req.user._id })
          .populate("collectionId", "name color")
          .lean(),

        Collection.find({ user: req.user._id }).lean(),
      ]);

    const data = {
      exportedAt: new Date(),
      notes,
      bookmarks,
      documents,
      collections,
    };

    const { format = "json" } = req.query;

    if (format === "csv") {
      const allData = [
        ...notes.map((item) => ({ type: "note", ...item })),
        ...bookmarks.map((item) => ({ type: "bookmark", ...item })),
        ...documents.map((item) => ({ type: "document", ...item })),
        ...collections.map((item) => ({ type: "collection", ...item })),
      ];

      res.header("Content-Type", "text/csv");
      res.attachment("mindmesh-all-data.csv");

      return res.send(convertToCSV(allData));
    }

    if (format !== "json") {
      return res.status(400).json({
        message: "Invalid format. Use json or csv.",
      });
    }

    res.header("Content-Type", "application/json");
    res.attachment("mindmesh-backup.json");

    return res.json(data);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  exportNotes,
  exportBookmarks,
  exportDocuments,
  exportCollections,
  exportAllData,
};