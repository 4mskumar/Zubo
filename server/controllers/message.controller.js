import { io, userSocketMap } from "../index.js"
import cloud from "../lib/cloud.js"
import { Message } from "../models/message.js"
import { User } from "../models/user.js"

export const getUserForSidebar = async (req, res) => {
    try {
      const userId = req.user._id;
  
      const allUsers = await User.find({ _id: { $ne: userId } }).select("-password");
  
      const unseenMessages = {};
      const enrichedUsers = [];
  
      const promises = allUsers.map(async (user) => {
        const userIdStr = user._id.toString();
        const isOnline = Boolean(userSocketMap[userIdStr]);
  
        const messages = await Message.find({
          senderId: user._id,
          receiverId: userId,
          seen: false,
        });
  
        const hasUnseen = messages.length > 0;
        if (hasUnseen) {
          unseenMessages[userIdStr] = messages.length;
        }
  
        enrichedUsers.push({
          ...user._doc,
          online: isOnline,
          hasUnseen,
        });
      });
  
      await Promise.all(promises);
  
      // Sort users by: online + hasUnseen > online > offline + hasUnseen > offline
      enrichedUsers.sort((a, b) => {
        const score = (u) => {
          if (u.online && u.hasUnseen) return 4;
          if (u.online && !u.hasUnseen) return 3;
          if (!u.online && u.hasUnseen) return 2;
          return 1;
        };
        return score(b) - score(a); // higher score first
      });
  
      res.json({
        success: true,
        users: enrichedUsers,
        unseenMessages,
      });
    } catch (error) {
      res.json({ success: false, message: error.message });
    }
  };
  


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
