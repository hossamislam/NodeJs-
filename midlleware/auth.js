import jwt from "jsonwebtoken";
import User from "../models/user.js";

const auth = async (req, res, next) => {
  try {
    console.log("Auth middleware started");
    
    // Check if authorization header exists
    const authHeader = req.header("Authorization");
    console.log("Authorization header:", authHeader);
    
    if (!authHeader || !authHeader) {
      return res.status(401).json({ message: "No token provided or invalid format" });
    }

    const token = authHeader.replace("Bearer ", "");
    console.log("Extracted token:", token.substring(0, 20) + "..."); // Log first 20 chars

    if (!token) {
      return res.status(401).json({ message: "No token found" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.SECRET);
    console.log("Decoded token:", decoded);

    // Find user
    const user = await User.findById(decoded.id).select("-password");
    console.log("Found user:", user ? user.email : "NO USER FOUND");

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    console.log("Auth successful for user:", user.email);
    next();
  } catch (error) {
    console.log("Auth error:", error.message);
    
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ message: "Invalid token signature" });
    }
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token expired" });
    }
    
    res.status(401).json({ message: "Token validation failed" });
  }
};

export default auth;