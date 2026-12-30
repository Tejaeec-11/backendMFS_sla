//Task 4 – Check whether the user exists in req.user



const authMiddleware = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            error: "Invalid credentials"
        });
    }

    next();
};

export default authMiddleware;


