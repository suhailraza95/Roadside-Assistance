require("./config/env");

const express = require("express");
const morgan = require("morgan");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const otpRoutes = require("./routes/otpRoutes");
const passwordRoutes = require("./routes/passwordRoutes");
const emailRoutes = require("./routes/emailRoutes");
const userSetupRoutes = require("./routes/userSetupRoutes");
const rescueTicketRoutes = require("./routes/rescueTicketRoutes");

const apiKeyMiddleware = require("./middleware/apiKeyMiddleware");
const errorMiddleware = require("./middleware/errorMiddleware");

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(morgan("tiny"));
app.use(express.json());

// API Key Protection
app.use(apiKeyMiddleware);

const API_BASE = "/api";

app.use(`${API_BASE}/auth`, authRoutes);
app.use(`${API_BASE}/otp`, otpRoutes);
app.use(`${API_BASE}/password`, passwordRoutes);
app.use(`${API_BASE}/email`, emailRoutes);

app.use(`${API_BASE}/user`, apiKeyMiddleware);
app.use(`${API_BASE}/user`, userSetupRoutes);
app.use(`${API_BASE}/user/rescue`, rescueTicketRoutes);

// Error Handler (must be last)
app.use(errorMiddleware);

// Start Server
const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});