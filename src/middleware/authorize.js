// Ye function check karega ki user ka role allowed hai ya nahi

const authorize = (...roles) => {
    return (req, res, next) => {
        console.log("Current User Role:", req.user.role); // For Debugging 
        console.log("Allowed Roles:", roles);

		// Verify if the user's role is included in the authorized list
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: `User role '${req.user.role}' is not authorized`
            });
        }
        next(); // Proceed to the next middleware or controller if authorized
    };
};

module.exports = authorize;
