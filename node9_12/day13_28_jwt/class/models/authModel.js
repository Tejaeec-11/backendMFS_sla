import mongoose from "mongoose";


const authSchema = new mongoose.Schema({
    username:String,
    useremail:String,
    userpassword:String
},{timestamps:true})


authSchema.index({ useremail: 1 }, { unique: true, collation: { locale: 'en', strength: 2 } })

const authModel = mongoose.model("day13class",authSchema)


export default authModel