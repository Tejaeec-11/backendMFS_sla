import mongoose from "mongoose";
//connect db to server

const ConnectDB = async ()=>{

    try {
        const dbconn = await mongoose.connect(process.env.MONGO_URI) //dbconn 
        console.log(`DB Connected Successfully ${dbconn.connection.host}`);//same in dbconn.connection.host 
        
    } catch (error) {

        console.log(error);
        process.exit(1)
        
        
    }

}


export default ConnectDB