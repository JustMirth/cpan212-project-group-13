import bcrypt from 'bcryptjs';
import { User } from '../models/userModel.js';
import { SESSION_COOKIE_NAME } from '../session.js';
import { endUserSession, startUserSession } from '../utils/session.js';
function safeUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
  };
}
export async function register(req, res, next) {
    if (!req.body) {
        return res.status(400).json({
            error: {
                message: "Validation failed",
                details: "Send a JSON object"
            }
        })
    }
    const password = req.body.password
    if (typeof password !== 'string' || password.length < 8) {
        return res.status(400).json({
            error: {
                message: "Validation failed",
                details: "Password must be at least 8 characters"
            }
        })
    }
    if (bcrypt.truncates(password)) {
        return res.status(400).json({
            error: {
                message: "Validation failed",
                details: "Password must be 72 bytes or fewer"
            }
        })
    }
    const passwordHash = await bcrypt.hash(password, 12)
    const user = new User({
        name: req.body.name,
        email: req.body.email,
        passwordHash: passwordHash,
    })
    try {
        await user.save()
    } catch (error) {
        if (error.code = DUPLICATE_KEY) {
            return res.status(409).json({
                error: {
                    message: "An account with this email already exists",
                    details: null
                }
            })
        }
    }
    await startUserSession(req,user)
    res.status(201).json({ user: safeUser(user) });
}

export async function login(req, res) {
    const wrongEmailPassword = "Email or password is incorrect"
    if (!req.body) {
        return res.status(400).json({
            error: {
                message: "Validation failed",
                details: "Send a JSON object"
            }
        })
    }
    const email = req.body.email;
    const password = req.body.password;
    if (typeof email !== 'string' || typeof password !== 'string') {
        return res.status(401).json({
            error: {
                message: wrongEmailPassword,
                details: null
            }
        })
    }
    const user = await User.findOne({ email: email.toLowerCase() }).select("+passwordHash");
    if (!user) {
        return res.status(401).json({
            error: {
                message: wrongEmailPassword,
                details: null
            }
        })
    }
    const matches = await bcrypt.compare(password, user.passwordHash);
    if (!matches) {
        return res.status(401).json({
            error: {
                message: wrongEmailPassword,
                details: null
            }
        })
    }
    await startUserSession(req, user);
    res.json({ user: safeUser(user) });
}

export async function logout(req, res) {
    await endUserSession(req);
    res.clearCookie(SESSION_COOKIE_NAME);
    res.status(204).end();
}

export async function me(req, res, next) {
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

        res.json({ user: safeUser(user) });
    } catch (error) {
        next(error);
    }
}