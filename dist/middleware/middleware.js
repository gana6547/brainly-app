import jwt, {} from "jsonwebtoken";
import mongoose from "mongoose";
export function userMiddleware(req, res, next) {
    const token = req.headers["authorization"];
    if (token) {
        const user = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = new mongoose.Types.ObjectId(req.userId);
        next();
    }
    else {
        return res.status(400).json({
            msg: "token not found"
        });
    }
}
//# sourceMappingURL=middleware.js.map