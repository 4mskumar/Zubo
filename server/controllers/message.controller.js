import { io, userSocketMap } from "../index.js"
import cloud from "../lib/cloud.js"
import { Message } from "../models/message.js"
import { User } from "../models/user.js"

export const getUserForSidebar = async (req, res) => {
    try {
        const userId = req.user._id

        // 🛠 FIXED: $ne instead of _ne
        const filteredUser = await User.find({ _id: { $ne: userId } }).select('-password')

        const unseenMessages = {}

        const promises = filteredUser.map(async (user) => {
            const message = await Message.find({ senderId: user._id, receiverId: userId, seen: false })
            if (message.length > 0) {
                unseenMessages[user._id] = message.length
            }
        })

        await Promise.all(promises)

        res.json({ success: true, users: filteredUser, unseenMessages })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


export const getMessage = async (req, res) => {
    try {
        const {id: selectedUserId} = req.params
        const myId = req.user._id
        const messages = await Message.find({
            $or:[
                {senderId: myId, receiverId: selectedUserId},
                {senderId: selectedUserId, receiverId: myId},
            ]
        })
        
        await Message.updateMany({senderId: selectedUserId, receiverId: myId}, {seen: true})
        
        res.json({success: true, messages})
    } catch (error) {
        res.json({success: false, message: error.message})
        
    }
}

export const markMessageAsSeen = async (req, res) => {
    try {
        const {id}  = req.params
        await Message.findByIdAndUpdate(id, {seen:true})
        res.json({success: true})
    } catch (error) {
       res.json({success: false, message: error.message})        
    }
    
}

export const sendMessage  =async (req, res) => {
    try {
        const {text, image} = req.body
        const receiverId = req.params.id        
        const senderId = req.user._id

        let imageUrl;
        if(image){
            const upload = await cloud.uploader.upload(image)
            imageUrl = upload.secure_url
        }

        const newMessage = await Message.create({
            senderId,
            receiverId,
            text,
            image: imageUrl
        })

        const receiverSocketId = userSocketMap[receiverId]
        if(receiverSocketId){
            io.to(receiverSocketId).emit('newMessage', newMessage)
        }
        

        res.json({success: true, msg:newMessage, message: 'Message sent successfully'})

    } catch (error) {
        res.json({success: false, message: error.message})                
    }
}