// This middleware checks if the user's role is allowed to access the route

exports.authorize = (...roles) => {
    return (req, res, next) => {
       // Ensuring user exists and has the required permissions
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ 
                message: `Role (${req.user.role}) is not allowed to access this resource` 
            });
        }
        next();
    };
};