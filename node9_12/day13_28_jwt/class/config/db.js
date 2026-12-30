import mongoose from "mongoose";



const connectDB = async ()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log(`mongoDB Connected ${conn.connection.host}`);
        return conn.connection
        
    } catch (error) {
        console.log(error);
        process.exit(1)
        
    }
}

export default connectDB