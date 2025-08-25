const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const helmet = require("helmet");
const hpp = require("hpp");
const rateLimit = require("express-rate-limit");
const mongoSanitize = require("express-mongo-sanitize");
const path = require("path");


const apiRoutes = require("./src/routes/api");

const app = express();

// Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors());
app.use(helmet());
app.use(hpp());
app.use(mongoSanitize());

// Static for uploads
app.use("/uploads", express.static(path.join(__dirname, "src/uploads")));

// Routes
app.use("/api", apiRoutes);

module.exports = app;