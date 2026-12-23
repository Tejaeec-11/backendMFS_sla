import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, trim: true },
    usermobile: Number,
    userage: Number,
    createdby: { type: String, default: "Admin" }
}, { timestamps: true });

const userModels = mongoose.model("usersdatas",userSchema)

export default userModels