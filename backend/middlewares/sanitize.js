const xss = require("xss");

function sanitizeObject(obj) {
  if (!obj) return obj;

  for (let key in obj) {
    if (typeof obj[key] === "string") {
      obj[key] = xss(obj[key]);        // تنظيف النصوص
    } else if (typeof obj[key] === "object") {
      sanitizeObject(obj[key]);        // تنظيف nested objects
    }
  }

  return obj;
}

module.exports = function sanitizeMiddleware(req, res, next) {
  // تنظيف body
  if (req.body) sanitizeObject(req.body);

  // تنظيف query
  if (req.query) sanitizeObject(req.query);

  // تنظيف params
  if (req.params) sanitizeObject(req.params);

  next();
};
