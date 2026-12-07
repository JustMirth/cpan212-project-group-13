import {Router} from 'express'
import { login,logout,me,register } from '../controllers/authController.js'
import { requireAuth } from '../middleware/requireAuth.js'
// import { authLimiter } from '../security.js'; // TODO someone needs to do #8 for this

export const authRouter = Router();

authRouter.post('/register', /* authLimiter, */ register)
authRouter.post('/login', /* authLimiter, */ login)
authRouter.post('/logout', logout)
authRouter.get('/me', requireAuth, me)