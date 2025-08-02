import express from 'express'
import {config} from 'dotenv'
import http from 'http'
import cors from 'cors'
import { connectDb } from './lib/db.js'
import { router as userRouter } from './routes/user.routes.js'
import { router as msgRouter } from './routes/message.routes.js'
import { Server } from 'socket.io'

config()
const PORT = process.env.PORT || 4000
const app = express()
app.use(cors())
const server = http.createServer(app)
app.use(express.json({limit: '4mb'}))

export const io = new Server(server, {
    cors: {origin: '*'}
})

export const userSocketMap = {}

io.on('connection', (socket) => {
    const userId = socket.handshake.query.userId
    console.log('connected', userId);
    if(userId) userSocketMap[userId] = socket.id    

    io.emit('getOnlineUsers', Object.keys(userSocketMap))
    io.on('disconnect', () => { 
        console.log('disconnected', userId);
        delete userSocketMap[userId]
        io.emit('getOnlineUsers', Object.keys(userSocketMap))
        
    })
})

app.use('/api/auth', userRouter)
app.use('/api/messages', msgRouter)

server.listen(PORT, async () => {
    console.log('server is live ' + PORT)
    await connectDb()
})