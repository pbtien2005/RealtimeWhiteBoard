import express from "express";
import cors from "cors";
import userRoutes from "./src/modules/user/user.route.js";
import meetingRoutes from "./src/modules/meeting/meeting.route.js";
import connectDB from "./src/config/db.js";
const app = express();
app.use(
  cors({
    origin: "http://localhost:5173", // FE Vite dev server
    credentials: true,
  }),
);

app.use(express.json());
connectDB();
app.use((req, res, next) => {
  console.log("Có request đến " + req.url);
  console.log(req.body);
  next();
});

// Mount Routes
app.use("/user", userRoutes);
app.use("/meeting", meetingRoutes);

// Global Error Handler Middleware
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
});

export default app;
