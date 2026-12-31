
const Note = require("../modals/note.js");
const Bookmark = require("../modals/bookmark.js");
const Collection = require("../modals/Collection.js");
const Tag = require("../modals/Tag.js");

const getKnowledgeGraph = async (req, res) => {
  try {
    const userId = req.user.id;

    const [notes, bookmarks, collections, tags] = await Promise.all([
      Note.find({ user: userId }).select("title tags collectionId"),
      Bookmark.find({ user: userId }).select("title tags collectionId"),
      Collection.find({ user: userId }).select("name color"),
      Tag.find({ user: userId }),
    ]);

    const nodes = [];
    const edges = [];

    // NOTE NODES
    notes.forEach((note) => {
      nodes.push({
        id: `note-${note._id}`,
        type: "note",
        label: note.title,
      });

      if (note.collectionId) {
        edges.push({
          source: `note-${note._id}`,
          target: `collection-${note.collectionId}`,
          relationship: "belongs_to",
        });
      }

      note.tags.forEach((tag) => {
        edges.push({
          source: `note-${note._id}`,
          target: `tag-${tag}`,
          relationship: "has_tag",
        });
      });
    });

    // BOOKMARK NODES
    bookmarks.forEach((bookmark) => {
      nodes.push({
        id: `bookmark-${bookmark._id}`,
        type: "bookmark",
        label: bookmark.title,
      });

      if (bookmark.collectionId) {
        edges.push({
          source: `bookmark-${bookmark._id}`,
          target: `collection-${bookmark.collectionId}`,
          relationship: "belongs_to",
        });
      }

      bookmark.tags.forEach((tag) => {
        edges.push({
          source: `bookmark-${bookmark._id}`,
          target: `tag-${tag}`,
          relationship: "has_tag",
        });
      });
    });

    // COLLECTION NODES
    collections.forEach((collection) => {
      nodes.push({
        id: `collection-${collection._id}`,
        type: "collection",
        label: collection.name,
        color: collection.color,
      });
    });

    // UNIQUE TAG NODES
    const uniqueTags = new Set([
      ...notes.flatMap((note) => note.tags || []),
      ...bookmarks.flatMap((bookmark) => bookmark.tags || []),
    ]);

    uniqueTags.forEach((tag) => {
      nodes.push({
        id: `tag-${tag}`,
        type: "tag",
        label: tag,
      });
    });

    res.status(200).json({
      message: "Knowledge graph fetched successfully",
      totalNodes: nodes.length,
      totalEdges: edges.length,
      nodes,
      edges,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { getKnowledgeGraph };
