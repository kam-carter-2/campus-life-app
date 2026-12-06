const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors({
  origin: process.env.CLIENT_ORIGIN
    ? process.env.CLIENT_ORIGIN.split(",").map((value) => value.trim())
    : true
}));
app.use(express.json({ limit: "1mb" }));
app.use("/auth", require("./auth"));

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    date: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true, maxlength: 200 }
  },
  { timestamps: true }
);

const Event = mongoose.models.Event || mongoose.model("Event", eventSchema);

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "campus-life-backend",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected"
  });
});

app.get("/events", async (_req, res, next) => {
  try {
    const events = await Event.find().sort({ date: 1 }).lean();
    res.json(events);
  } catch (error) {
    next(error);
  }
});

app.post("/events", async (req, res, next) => {
  try {
    const { title, date, location } = req.body || {};
    if (![title, date, location].every((value) => typeof value === "string" && value.trim())) {
      return res.status(400).json({
        error: "title, date, and location are required string fields"
      });
    }

    const event = await Event.create({
      title: title.trim(),
      date: date.trim(),
      location: location.trim()
    });
    return res.status(201).json(event);
  } catch (error) {
    return next(error);
  }
});

app.use((error, _req, res, _next) => {
  console.error(error);
  if (error.name === "ValidationError") {
    return res.status(400).json({ error: "Invalid event data" });
  }
  return res.status(500).json({ error: "Internal server error" });
});

module.exports = app;
