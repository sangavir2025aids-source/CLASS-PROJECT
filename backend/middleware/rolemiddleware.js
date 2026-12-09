const authorizedrole = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });
        }

        const userRole = req.user.role ? req.user.role.toLowerCase() : "";
        const roles = allowedRoles.map((role) => role.toLowerCase());

        if (!roles.includes(userRole)) {
            return res.status(403).json({
                success: false,
                message: "you dont have permisson to access this resource",
                yourRole: req.user.role
            });
        }

        next();
    };
};

module.exports = authorizedrole;
