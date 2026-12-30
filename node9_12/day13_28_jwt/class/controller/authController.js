import bcrypt from 'bcrypt'
import authModel from '../models/authModel.js'
import jwt from 'jsonwebtoken'


export const addingDatas = async (req, res) => {

    try {

        const {username,useremail,userpassword} = req.body

        const hashPassword = await bcrypt.hash(userpassword,10)

        const add = await authModel.create({username,useremail,userpassword:hashPassword})
        
        res.status(201).json({msg:"Successfully Done",add})

    } catch (error) {

        console.log('Error',error);
        res.status(500).json({msg:"error"})
        
        
    }
    
}

export const loginDatas = async (req, res) => {

    try {
        const {useremail,userpassword} = req.body
       
        const usersDatas = await authModel.findOne({useremail})

        if(!usersDatas){
            return res.status(404).json({msg:"Invalid email"})
        }

        // console.log('usersDatas',usersDatas);
        

        const passwordCheck = await bcrypt.compare(userpassword,usersDatas.userpassword)


        if(!passwordCheck){

            return res.status(404).json({msg:"Invalid Password"})

        }
//toekn genertare line*********
        const token =  jwt.sign({id:usersDatas._id.toString(),
            username:usersDatas.username},
            process.env.JWT_SECRET,
            {algorithm:"HS256",expiresIn:"2d"})

        console.log(token);
//this jwt token generate
        res.status(200).json({msg:"Success",usersDatas,token})
        
        

    } catch (error) {

        console.log('Error',error);
        res.status(500).json({msg:"error"})
        
    }

    
}




export const mydatas = async(req,res)=>{


    try {

        

        res.status(200).json({msg:"Success",myuserdatas:req.myuserdatas})
        
    } catch (error) {

        console.log('Error',error);
        res.status(500).json({msg:"error"})
        
    }

} 