const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { users, getNextUserId } = require("../data/store");
const { JWT_SECRET } = require("../middleware/auth");

// POST /auth/register
async function register(req, res, next) {
  try {
    const { username, password } = req.body || {};

    if (typeof username !== "string" || username.trim().length < 3) {
      return res.status(400).json({ message: "username must be at least 3 characters" });
    }
    if (typeof password !== "string" || password.length < 6) {
      return res.status(400).json({ message: "password must be at least 6 characters" });
    }

    const name = username.trim().toLowerCase();
    if (users.find((u) => u.username === name)) {
      return res.status(409).json({ message: "Username already taken" });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = { id: getNextUserId(), username: name, passwordHash };
    users.push(user);

    res.status(201).json({ message: "User registered", user: { id: user.id, username: user.username } });
  } catch (err) {
    next(err);
  }
}

// POST /auth/login
async function login(req, res, next) {
  try {
    const { username, password } = req.body || {};

    const user = users.find((u) => u.username === String(username || "").trim().toLowerCase());
    const passwordOk = user && (await bcrypt.compare(String(password || ""), user.passwordHash));

    // same message for both failures so nobody can guess which usernames exist
    if (!passwordOk) {
      return res.status(401).json({ message: "Invalid username or password" });
    }

    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: "1h" });
    res.status(200).json({ token });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login };
