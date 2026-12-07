import { User } from "../models/userModel.js";

export async function requireAuth(req, res, next) {
    if (!req.session || !req.session.userId) {
        return res.status(401).json({
            error: {
                message: "Authentication required",
                details: null,
            },
        });
    }

    try {
        const user = await User.findById(req.session.userId);

        if (!user) {
            return res.status(401).json({
                error: {
                    message: "Authentication required",
                    details: null,
                },
            });
        }

        req.user = user;
        next();
    } catch (error) {
        next(error);
    }
}