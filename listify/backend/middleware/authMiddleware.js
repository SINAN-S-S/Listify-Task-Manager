const jwt = require("jsonwebtoken");

const User = require("../models/User");

// verify jwt token and attach user
const protect = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        let token = null;

        if (authHeader && authHeader.startsWith("Bearer ")) {
            token = authHeader.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({ message: "Not authorized, no token provided" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({ message: "User belonging to this token no longer exists" });
        }

        req.user = user;
        next();
    } catch (error) {
        let message = "Not authorized, invalid token";

        if (error.name === "TokenExpiredError") {
            message = "Session expired, please log in again";
        }

        return res.status(401).json({ message });
    }
};

module.exports = { protect };
