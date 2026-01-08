const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Backend Day 18 is working 🚀");
});

app.get("/api/info", (req, res) => {
  res.json({
    project: "Full Stack Starter",
    status: "Running",
    tech: ["Node.js", "Express"],
    author: "You"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
