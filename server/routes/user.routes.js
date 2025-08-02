import express from 'express'
import { checkAuth, login, signup, updateProfile } from '../controllers/user.controller.js'
import { protectRoute } from '../middleware/auth.js'

export const router = express.Router()

router.post('/signup', signup)
router.post('/login', login)
router.put('/update',protectRoute ,updateProfile)
router.post('/check',protectRoute ,checkAuth)