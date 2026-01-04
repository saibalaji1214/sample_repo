module.exports = (req, res, next) => {
    // Check if user is logged in (req.user set by protectedResource)
    // AND if user role is admin
    if (req.user && req.user.role === 'admin') {
        next(); // User is admin, proceed
    } else {
        return res.status(403).json({ error: "Access denied. Admin privileges required." });
    }
};
