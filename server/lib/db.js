import { config } from "dotenv";
import mongoose from "mongoose";
config()

export const connectDb = async () => {
    try {
        mongoose.connection.on('connected', () => {
            console.log('DB CONNECTED YAYYY!!!');            
        })
        await mongoose.connect(`${process.env.DB_URI}/chat-app`)
    } catch (error) {
        console.log(error.messsage);
        
    }
}