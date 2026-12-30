//Task 4 – Check whether the user is an admin.


const authMiddleware = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            error: "Invalid credentials"
        });
    }

    next();
};

export default authMiddleware;



// Status	Meaning
// 401	Authentication required or invalid
// 403	Authenticated but insufficient permissions