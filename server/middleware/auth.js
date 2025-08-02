import { config } from 'dotenv'
import { User } from '../models/user.js'
import jwt from 'jsonwebtoken'
config()

export const protectRoute = async (req, resizeBy, next) => {
    try {
        const token = req.headers.token
        const decoded = jwt.verify(token, process.env.SECRET_KEY)
        const user = await User.findById(decoded.userId)
        if(!user){
            return res.json({success: false, message: 'usernot found'})
        }
        req.user = user
        next()
    } catch (error) {
        res.json({success: false, message: error.message})
        
    }
}