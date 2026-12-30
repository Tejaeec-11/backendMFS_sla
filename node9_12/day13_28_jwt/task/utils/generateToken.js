// Task 3 – Generate token with 2-day expiry.

// Task 5 – Generate token with 1-hour expiry.

// One function handles both.


import jwt from "jsonwebtoken";

const generateToken = (payload, expiresIn = "2d") => {
    const token = jwt.sign(
        payload,
        process.env.JWT_SECRET,
        {
            algorithm: "HS256",
            expiresIn: expiresIn
        }
    );

    return token;
};

export default generateToken;
