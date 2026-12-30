import mongoose from "mongoose";


const crudSchema= new mongoose.Schema({
   tasktitle:String,
   usertask:String,
   taskdate:Date,
   status:{type:String,default:"Pending"}
},{timestamps:true})



const crudModel = mongoose.model("day12class",crudSchema)


export default crudModel