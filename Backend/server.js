const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const noteRoutes = require("./routers/noteRoutes.js");
const bookmarkRoutes = require("./routers/bookmarkRoutes");
const documentRoutes = require("./routers/documentRoute.js");
const collectionRoutes = require("./routers/collectionRoute");
const tagRoutes = require("./routers/TagRouters.js");
const favoriteRoutes = require("./routers/favoriteRoutes.js");
const searchRoutes = require("./routers/searchRoutes.js");
const activityRoutes = require("./routers/activityRoute");
const profileRoutes = require("./routers/profileRoute.js");
const dashboardRoutes = require("./routers/dashboardRoutes.js");
const connectDB = require("./config/db.js");
const authRoutes = require("./routers/authRoute.js");
const adminRoutes = require("./routers/adminRoute.js");
const knowledgeGraphRoutes = require("./routers/KnowledgeRoute.js");
const journalRoutes = require("./routers/journalRouter.js");
const exportRoutes = require("./routers/exportRoutes.js");
dotenv.config();

// Connect MongoDB
connectDB();

const app = express();

// Middlewares
app.use(helmet());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/tags", tagRoutes);
app.use("/api/bookmarks", bookmarkRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/collections", collectionRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/activities", activityRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/knowledge-graph", knowledgeGraphRoutes);
app.use("/api/journals", journalRoutes);
app.use("/api/export", exportRoutes);
// Default route
app.get("/", (req, res) => {
    res.send("MindMesh API is running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
