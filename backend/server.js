import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import dns from "node:dns";
import authRoutes from "./routes/authRoutes.js";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import accountRoutes from "./routes/accountRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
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
app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use("/api/accounts", accountRoutes);

app.use("/api/categories", categoryRoutes);

app.use("/api/transactions", transactionRoutes);
// Start server after connecting to MongoDB
const startServer = async () => {
  await connectDB();

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`LABHA server running on port ${PORT}`);
  });
};

startServer();
