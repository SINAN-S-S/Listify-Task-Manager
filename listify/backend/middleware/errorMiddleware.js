// handle unknown routes
const notFound = (req, res, next) => {
    const error = new Error(`Route not found: ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
};

// format and send errors as json
const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || err.status || 500;
    let message = err.message || "Server error";

    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid resource ID";
    } else if (err.name === "ValidationError") {
        statusCode = 400;
        const list = [];

        for (const key of Object.keys(err.errors)) {
            list.push(err.errors[key].message);
        }

        message = list.join(", ");
    } else if (err.code === 11000) {
        statusCode = 409;
        message = "An account with this email already exists";
    }

    if (statusCode === 500) {
        message = "Server error";
    }

    res.status(statusCode).json({ message });
};

module.exports = { notFound, errorHandler };
