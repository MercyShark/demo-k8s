const express = require("express");
const os = require("os");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok i'm doing good VERSION 3.", timestamp: new Date().toISOString() });
});

app.get("/api/message", (_req, res) => {
  res.json({
    message: "Hello from the backend!",
    version: process.env.APP_VERSION || "unknown",
    hostname: os.hostname(),
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
