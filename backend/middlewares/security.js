const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const hpp = require("hpp");
const mongoSanitize = require("express-mongo-sanitize");
const compression = require("compression");
const cors = require("cors");
const morgan = require("morgan");
const sanitizeAll = require("./sanitizeAll"); // middleware اللي عملناه

module.exports = function securitySetup(app) {
  // HTTP headers protection
  app.use(helmet());

  // Logging (dev only)
  if (process.env.NODE_ENV === "development") {
    app.use(morgan("dev"));
  }

  // CORS (آمن)
  app.use(
    cors({
      origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
      credentials: true,
      methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    })
  );

  // Rate limit – حماية من brute force
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000, // 15 دقيقة
      max: 200,
      message: "Too many requests, try again later.",
    })
  );

  // تنظيف من NoSQL Injection
  app.use(mongoSanitize());

  // تنظيف XSS لجميع المدخلات
  app.use(sanitizeAll);

  // منع HPP Attack
  app.use(hpp());

  // ضغط responses
  app.use(compression());

  return app;
};
