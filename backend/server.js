import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import dns from "node:dns";

import connectDB from "./config/db.js";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

// Test route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "LABHA API is running",
    environment: process.env.NODE_ENV,
  });
});

// Start server after connecting to MongoDB
const startServer = async () => {
  await connectDB();

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`LABHA server running on port ${PORT}`);
  });
};

startServer();
