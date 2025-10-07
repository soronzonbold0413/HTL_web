// app.js
const express = require("express");
const path = require("path");
const app = express();

// Serve React static files
app.use(express.static(path.join(__dirname, "build")));

// Handle API routes here if you have any
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from Express!" });
});

// All other requests go to React index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

module.exports = app;
