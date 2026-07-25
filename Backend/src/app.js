import express from "express";
import dotenv from "dotenv";
import db from "./db/db.config.js";
import restaurantRoutes from "./routes/restaurant.route.js";
import tableRoutes from "./routes/table.route.js";
import categoryRoutes from "./routes/category.route.js";
import menuItemRoutes from "./routes/menuItems.route.js";
import customerRoutes from "./routes/customer.route.js";
import orderRoutes from "./routes/order.route.js";
import paymentRoutes from "./routes/payment.route.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import { client } from "./utils/phonePe.config.js";

dotenv.config();
const app = express();
// Initialize PhonePe client
if (!client) {
  console.error("Failed to initialize PhonePe client");
  process.exit(1);
}

db();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin:
      process.env.NODE_ENV === "production"
        ? process.env.FRONTEND_URL
        : "http://localhost:3001", // o
    credentials: true,
  })
);
app.use(cookieParser());

app.use("/api/restaurant", restaurantRoutes);
app.use("/api/table", tableRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/menu", menuItemRoutes);
app.use("/api/customer", customerRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/payment", paymentRoutes);


app.get("/", (req, res) => {
  res.send("Hello World");
});

// Global error handler middleware
app.use((err, req, res, next) => {
  console.error("Error:", err.message);

  // Default error status and message
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  // Send error response
  res.status(statusCode).json({
    success: false,
    message: message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

// 404 handler for unmatched routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

export default app;
