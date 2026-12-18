import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import accountRoutes from "./routes/accountRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import budgetRoutes from "./routes/budgetRoutes.js";
import personRoutes from "./routes/personRoutes.js";
import settlementRoutes from "./routes/settlementRoutes.js";
import repaymentRoutes from "./routes/repaymentRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import recurringTransactionRoutes from "./routes/recurringTransactionRoutes.js";
import settingsRoutes from "./routes/settingsRoutes.js";
import passwordRoutes from "./routes/passwordRoutes.js";
import accountDeletionRoutes from "./routes/accountDeletionRoutes.js";
import backupRoutes from "./routes/backupRoutes.js";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
dotenv.config();

const app = express();

// Allowed frontend origins
const allowedOrigins = [
  "http://localhost:5173",
  "https://labha-omega.vercel.app",
];

// Middleware
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

// Route registrations
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/accounts", accountRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/budgets", budgetRoutes);
app.use("/api/people", personRoutes);
app.use("/api/settlements", settlementRoutes);
app.use("/api/repayments", repaymentRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/recurring-transactions", recurringTransactionRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/password", passwordRoutes);
app.use("/api/account-deletion", accountDeletionRoutes);
app.use("/api/backup", backupRoutes);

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
