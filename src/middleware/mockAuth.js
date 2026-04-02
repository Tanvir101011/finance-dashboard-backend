const mockAuth = (req, res, next) => {
    // Postman ke 'role' header se value uthayega
    // Agar header missing hai, toh default 'Viewer' set hoga
    const userRole = req.header('x-user-role') || 'Viewer';

    req.user = {
        id: "65f1a2b3c4d5e6f7a8b9c0d1",
        role: userRole,
        status: "active"
    };

    console.log(`Auth Middleware: Acting as ${userRole}`);
    next();
};

module.exports = mockAuth;