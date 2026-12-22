import crudModel from "../models/crudModel.js"
//header catch same for all header,params,put,delete
export const addingDatas = async (req,res)=>{

   try {
      const {username,userage,usermobile,useremail} = req.body
      if(!username || !userage || !usermobile || !useremail) {
        res.status(404).json({msg:"Data Needed"})
        return
     }//ifelse
     const checkEmail = await crudModel.findOne({useremail})
     //  console.log(checkEmail);
     if(checkEmail){
        res.status(404).json({msg:"Already In Use"})
        return
      }
      const add  = await crudModel.create({username,userage,usermobile,useremail});
      res.status(201).json({msg:"Successfully Created"})
      } catch (error) {
      console.log('error',error);
      res.status(500).json({msg:error.message})
       }
     }



export const gettingDatas = async (req,res)=>{//id not**
 
      try {

        const getting = await crudModel.find()

        res.status(200).json({mydatas:getting})
        
      } catch (error) {

      console.log('error',error);

       res.status(500).json({msg:error.message})
        
      }


}
//params

export const getByIdDatas = async (req,res) =>{

      try {

        const {userid} = req.params


        const getone = await crudModel.findById(userid)//model iruka any one ur id 

        res.status(200).json({getone})
        
      } catch (error) {

      console.log('error',error);

       res.status(500).json({msg:error.message})
        
      }


}
//put

export const updateDatas = async(req,res)=>{


    try {

       const {userid} = req.params 

       const {username,userage,usermobile,useremail} = req.body ?? {}

    if(!username || !userage || !usermobile || !useremail) {
        res.status(404).json({msg:"Data Needed"})
        return
    }

   
     const updatedata = await crudModel.findByIdAndUpdate(userid,{username,userage,usermobile,useremail},{returnDocument:"after"})//(2 parameter) //update new(not in use) ,*returndocument,*runvalidation

     res.status(200).json({msg:"Successfully Updated"})
    

        
    } catch (error) {

      console.log('error',error);

       res.status(500).json({msg:error.message})
        
      }

}
//delete

export const deletedatas = async (req,res)=>{

    

    try {
        const {userid} = req.params 
        const deleteDatasNew = await crudModel.findByIdAndDelete(userid)
        res.status(200).json({msg:"Successfully Deleted"})
    } catch (error) {

       console.log('error',error);

       res.status(500).json({msg:error.message})
        
    }

}