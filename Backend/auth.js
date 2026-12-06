const express = require("express");
const crypto = require("node:crypto");
const { promisify } = require("node:util");
const User = require("./models/User");

const router = express.Router();
const scrypt = promisify(crypto.scrypt);
const SECRET = process.env.JWT_SECRET || "campus-life-class-project-dev-secret";
const TOKEN_LIFETIME = 7 * 24 * 60 * 60;

function createToken(user) {
  const header = Buffer.from(JSON.stringify({
    alg: "HS256",
    typ: "JWT"
  })).toString("base64url");

  const payload = Buffer.from(JSON.stringify({
    sub: user._id.toString(),
    exp: Math.floor(Date.now() / 1000) + TOKEN_LIFETIME
  })).toString("base64url");

  const input = header + "." + payload;
  const signature = crypto
    .createHmac("sha256", SECRET)
    .update(input)
    .digest("base64url");

  return input + "." + signature;
}

function authenticate(req, res, next) {
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");

  if (!token) {
    return res.status(401).json({ error: "Please log in first." });
  }

  try {
    const parts = token.split(".");
    if (parts.length !== 3) throw new Error("Invalid token");

    const input = parts[0] + "." + parts[1];
    const expected = crypto.createHmac("sha256", SECRET).update(input).digest();
    const actual = Buffer.from(parts[2], "base64url");

    if (
      actual.length !== expected.length ||
      !crypto.timingSafeEqual(actual, expected)
    ) {
      throw new Error("Invalid signature");
    }

    const payload = JSON.parse(
      Buffer.from(parts[1], "base64url").toString("utf8")
    );

    if (!payload.exp || payload.exp <= Math.floor(Date.now() / 1000)) {
      throw new Error("Expired token");
    }

    req.userId = payload.sub;
    next();
  } catch {
    return res.status(401).json({
      error: "Your session expired. Please log in again."
    });
  }
}

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body || {};

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof password !== "string" ||
      password.length < 8
    ) {
      return res.status(400).json({
        error: "Enter your name, a valid email, and a password with at least 8 characters."
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({
        error: "That email already has an account. Please log in."
      });
    }

    const salt = crypto.randomBytes(16).toString("hex");
    const hash = await scrypt(password, salt, 64);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash: salt + ":" + hash.toString("hex")
    });

    return res.status(201).json({
      message: "Account created successfully!",
      token: createToken(user),
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        error: "That email already has an account."
      });
    }

    console.error("Signup error:", error);
    return res.status(500).json({ error: "Unable to create account." });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        error: "Enter your email and password."
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    });

    if (!user) {
      return res.status(401).json({
        error: "Email or password is incorrect."
      });
    }

    const [salt, savedHash] = user.passwordHash.split(":");
    const hash = await scrypt(password, salt, 64);
    const expected = Buffer.from(savedHash, "hex");

    if (
      hash.length !== expected.length ||
      !crypto.timingSafeEqual(hash, expected)
    ) {
      return res.status(401).json({
        error: "Email or password is incorrect."
      });
    }

    return res.json({
      message: "Logged in successfully!",
      token: createToken(user),
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ error: "Unable to log in." });
  }
});

router.get("/me", authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .select("_id name email")
      .lean();

    if (!user) {
      return res.status(401).json({ error: "Account not found." });
    }

    return res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    return res.status(500).json({ error: "Unable to load account." });
  }
});

module.exports = router;
