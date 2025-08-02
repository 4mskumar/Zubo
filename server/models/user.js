import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email: {type:String, unique: true, required: true},
    fullName: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    profilePic: {
        type: String,
        default: ''
    },
    bio: {
        type: String,
        // default: ''
    }, 
}, {timestanps: true})

export const User = mongoose.model('User', userSchema)

