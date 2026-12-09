const ratelimit = require("express-rate-limit");

const limiter = ratelimit({
    windowMs: 15 * 60 * 1000,
    limit: 500, // Changed from 5 to 500
    message: {
        success: false,
        message: "Too many requests, try again later"
    },
    standardHeaders: "draft-8",
    legacyHeaders: false
});

module.exports = limiter;
