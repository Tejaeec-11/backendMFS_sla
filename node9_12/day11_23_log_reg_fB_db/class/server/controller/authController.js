import authModel from "../models/authModel.js"
import bcrypt from "bcryptjs"

export const addingDatas = async(req,res)=>{

    try {
      const {username,useremail,userpassword} = req.body
      const hashPassword =  await bcrypt.hash(userpassword,10)
      const adding =  await authModel.create({username,useremail,userpassword}) 
      res.status(201).json({msg:"successfully created"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:"internal error "})
        
    }
}

       export const loginDatas = async(req,res)=>{



                   try {

                    const {useremail,userpassword} = req.body

            const checkEmail = await authModel.findOne({useremail})

if(!checkEmail){

              res.status(404).json({msg:"Email not found"})

return

}

          const checkPassword = await bcrypt.compare(userpassword,checkEmail.userpassword)

if(!checkPassword){

               res.status(404).json({msg:"passwornd not mathch"})

return

}


         res.status(200).json({msg:"successfully created",checkEmail})


        } catch (error) {

           console.log(error);

          res.status(500).json({msg:"internal error "})


}

}