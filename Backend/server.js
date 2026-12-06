require("dotenv").config();

const mongoose = require("mongoose");
const app = require("./app");

const PORT = Number(process.env.PORT) || 5001;
const MONGO_URI = process.env.MONGO_URI;

async function start() {
  if (!MONGO_URI) {
    throw new Error("MONGO_URI is required. Set it in the environment before starting the API.");
  }

  await mongoose.connect(MONGO_URI);
  console.log("MongoDB connected");

  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Campus Life API listening on port ${PORT}`);
  });

  const shutdown = async (signal) => {
    console.log(`${signal} received; shutting down`);
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
  };

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
}

start().catch((error) => {
  console.error("Failed to start Campus Life API:", error.message);
  process.exit(1);
});
