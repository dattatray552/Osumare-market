const jwt = require("jsonwebtoken");

// In a real project this comes from an environment variable (.env file)
const JWT_SECRET = process.env.JWT_SECRET || "osumare-dev-secret-change-me";

function authenticate(req, res, next) {
  const header = req.headers.authorization || "";
  const [type, token] = header.split(" ");

  if (type !== "Bearer" || !token) {
    return res.status(401).json({ message: "Missing token. Send: Authorization: Bearer <token>" });
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

module.exports = { authenticate, JWT_SECRET };
