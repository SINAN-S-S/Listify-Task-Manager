const jwt = require("jsonwebtoken");

const User = require("../models/User");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// sign jwt token for user
const signToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    });
};

// strip password before sending user
const formatUser = (user) => ({
    _id: user._id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
});

// register a new user
const register = async (req, res, next) => {
    try {
        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
            return res.status(400).json({ message: "Invalid request body" });
        }

        const { name, email, password } = req.body;

        // validate input
        if (typeof name !== "string" || name.trim().length < 2) {
            return res.status(400).json({ message: "Name must be at least 2 characters" });
        }

        if (typeof email !== "string" || !emailRegex.test(email.trim())) {
            return res.status(400).json({ message: "Please provide a valid email address" });
        }

        if (typeof password !== "string" || password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (await User.findOne({ email: normalizedEmail })) {
            return res.status(409).json({ message: "An account with this email already exists" });
        }

        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password,
        });

        res.status(201).json({
            token: signToken(user._id),
            user: formatUser(user),
        });
    } catch (error) {
        next(error);
    }
};

// log in existing user
const login = async (req, res, next) => {
    try {
        if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
            return res.status(400).json({ message: "Invalid request body" });
        }

        const { email, password } = req.body;

        // validate input
        if (typeof email !== "string" || !emailRegex.test(email.trim())) {
            return res.status(400).json({ message: "Please provide a valid email address" });
        }

        if (typeof password !== "string" || !password) {
            return res.status(400).json({ message: "Password is required" });
        }

        const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");

        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        res.json({
            token: signToken(user._id),
            user: formatUser(user),
        });
    } catch (error) {
        next(error);
    }
};

// get logged-in user profile
const getMe = async (req, res) => {
    res.json({ user: formatUser(req.user) });
};

module.exports = { register, login, getMe };
