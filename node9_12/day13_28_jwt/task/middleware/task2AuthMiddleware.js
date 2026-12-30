//Task 2 – Authenticate JWT token using mySecretKey.


import jwt from "jsonwebtoken";

const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            msg: "Authorization header is required"
        });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            msg: "Token is required"
        });
    }

    try {
        const decoded = jwt.verify(token, "mySecretKey");

        req.user = decoded;

        next();
    } catch (error) {
        return res.status(401).json({
            msg: "Invalid or expired token"
        });
    }
};

export default authenticate;

