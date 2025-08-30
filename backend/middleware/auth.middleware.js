//ECHO is on.

import jwt from "jsonwebtoken";

export function authMiddleware(req, res, next) {
    const token = req.headers. authorization?.split(" ")[1];

    if(!token) {
        return res.status(401).json({
            error: true,
            message: "Unauthorized: No token provided"
        });
    }

    try {
        const deceoded = jwt.verify(token, process.env.JWT_SECRET || "default_secret");
        req.user = deceoded;
        next();
    }
    catch(err) {
        return res.status(403).json({
            error: true,
            message: "Forbidden: Invalid token"
        });
    }
}