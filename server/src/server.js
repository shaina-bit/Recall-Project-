const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/authRoutes");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const itemRoutes = require("./routes/itemRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const errorHandler = require("./middleware/errorMiddleware");

const app = express();

// 1️⃣ Restrict CORS to the configured frontend URL
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type"],
  }),
);

// 2️⃣ Limit JSON payload size to 10kb
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());

// 3️⃣ Helmet — adds security HTTP headers
// (Install via: npm install helmet in the server directory)
const helmet = require("helmet");
app.use(helmet());

app.get("/", (req, res) => {
  res.json({ message: "Welcome to Recall API!" });
});

app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/categories", categoryRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Centralized error handler
app.use(errorHandler);

// Start HTTP server after MongoDB connection succeeds
let server; // will hold the http.Server instance
let started = false; // guard against multiple starts
let shuttingDown = false; // guard against duplicate shutdown

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    const PORT = process.env.PORT || 5000;

    // Prevent starting the server more than once
    if (!started) {
      started = true;
      server = app.listen(PORT, () => {
        console.log(`Recall API running on port ${PORT}`);
      });
    }

    // 4️⃣ Graceful shutdown handler
    const gracefulShutdown = async () => {
      if (shuttingDown || !server) return;
      shuttingDown = true;

      try {
        // Stop accepting new requests and wait for existing ones to finish
        await new Promise((resolve, reject) => {
          server.close((err) => {
            if (err) reject(err);
            else resolve();
          });
        });
        console.log("HTTP server closed");

        // Disconnect Mongoose
        await mongoose.connection.close();
        console.log("Mongoose disconnected");
      } catch (err) {
        console.error("Error during graceful shutdown:", err);
      } finally {
        // Exit the process after cleanup completes
        process.exit(0);
      }
    };

    // Register SIGTERM and SIGINT listeners
    process.on("SIGTERM", gracefulShutdown);
    process.on("SIGINT", gracefulShutdown);
  })
  .catch((error) => {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  });
