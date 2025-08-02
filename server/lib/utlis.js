import { config } from 'dotenv'
import jwt from 'jsonwebtoken'
config()

export const genToken = (userId)=> {
    const token = jwt.sign({userId}, process.env.SECRET_KEY)
    return token
}