import mongoose from "mongoose";

const connectDatabase = async()=>{
    try{
        const condb = await mongoose.connect(process.env.MONGO_URI)
        console.log(`mongoes connected to backend ${condb.connect.host}`);
        
    }catch(error){
        console.log('error');
         process.exit(1)//mongo error irutha server cut agidhum

    }
}
export default connectDatabase

// Explanation
// 1. import mongoose from "mongoose"

// Mongoose is used to connect Node.js with MongoDB and manage database operations.

// 2. async

// We use async because connecting to MongoDB takes time.

// 3. try

// We write database connection code inside try.

// 4. await mongoose.connect()

// Connects our backend to MongoDB using the connection URL.

// 5. condb.connection.host

// Displays the MongoDB host after successful connection.

// Small correction: use condb.connection.host, not condb.connect.host.

// 6. catch(error)

// If the database connection fails, the catch block handles the error.

// 7. process.exit(1)

// Stops the Node.js process because the database connection failed.
// 3. .env file
// Your .env file should contain: