import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

const protect = async (req, res, next) => {
  try {

    let token = req.cookies?.token;

    const authHeader = req.headers.authorization;

    // Bearer token authentication
    if (authHeader) {

      const [scheme, value] = authHeader.split(" ");

      if (scheme.toLowerCase() !== "bearer" || !value) {
        return res.status(401).json({
          message: "Invalid authorization header"
        });
      }

      token = value;
    }

    if (!token) {
      return res.status(401).json({
        message: "Access denied. Please login"
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET,
      {
        algorithms: ["HS256"]
      }
    );

    const user = await User.findById(
      decoded.id
    );

    if (!user) {
      return res.status(401).json({
        message: "User not found"
      });
    }

    req.user = user;

    next();

  } catch (error) {

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Token expired. Please login again"
      });
    }

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        message: "Invalid token"
      });
    }

    res.status(500).json({
      message: "Authentication failed"
    });
  }
};

export default protect;