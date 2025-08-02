import cloud from "../lib/cloud.js"
import { genToken } from "../lib/utlis.js"
import { User } from "../models/user.js"
import bcrypt from 'bcryptjs'

export const signup = async (req, res) => {
    const {fullName, email, password, bio} = req.body

    try {
        if (!fullName || !bio || !password || !email){
            return res.json({success: true, message: 'Missing Details'})
        }
        
        const user = await User.findOne({email})
        if(user){
            return res.json({success: true, message: 'User already exists'})            
        }

        const salt =  await bcrypt.genSalt(10)

        const hashedPass = await bcrypt.hash(password, salt)
        const newUser = await User.create({
            fullName,
            email,
            password: hashedPass,
            bio
        })
        console.log('created: '+ newUser);
        
        const token = genToken(newUser._id) 
        res.json({success:true, user: newUser, message: "Account created succesfully", token})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
                
    }
}

export const login = async (req, res) => {
    try {
        const {email, password} = req.body
        const userData = await User.findOne({email})
        const isPassCorrect = await bcrypt.compare(password, userData.password)

        if (!isPassCorrect){
            return res.json({success: false, message: 'Incorrect username or password'})
        }
        const token = genToken(userData._id)
        res.json({success:true, user:userData , message: "Login succesfully", token})
    } catch (error) {
        
        res.json({success: false, message: error.message})
    }
}

export const checkAuth = (req, res) => {
    res.json({success: true, user: req.user})
}

export const updateProfile = async (req, res) => {
    try {
        const {bio, fullName, profilePic} = req.body
        const userId = req.user._id
        
        let updateUser
        if(!profilePic){
            updateUser = await User.findByIdAndUpdate(userId, {bio, fullName}, {new: true})
        }else{
            const upload = await cloud.uploader.upload(profilePic)
            
            updateUser = await User.findByIdAndUpdate(userId, {profilePic: upload.secure_url ,bio, fullName}, {new: true})
        }
        res.json({success: true, user: updateUser})
    } catch (error) {
        res.json({success: false, message: error.message})
        
    }
}