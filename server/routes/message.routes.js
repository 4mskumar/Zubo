import express from 'express'
import { protectRoute } from '../middleware/auth.js'
import { getMessage, getUserForSidebar, markMessageAsSeen, sendMessage } from '../controllers/message.controller.js'

export const router = express.Router()

router.get('/users',protectRoute, getUserForSidebar)
router.get('/:id',protectRoute, getMessage)
router.put('/mark/:id',protectRoute ,markMessageAsSeen)
router.post('/send/:id',protectRoute ,sendMessage)
// router.post('/check',protectRoute ,checkAuth)