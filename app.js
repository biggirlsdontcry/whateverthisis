const express = require("express");
const path = require("path");

const pagesRoutes = require("./routes/pages");
const lawsRoutes = require("./routes/laws");

const app = express();

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Static files
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/", pagesRoutes);
app.use("/laws", lawsRoutes);

// Server
const PORT = 3000;
app.listen(PORT, () => {
   console.log(`Algerianloi4free running on http://localhost:${PORT}`);
});
