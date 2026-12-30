import crudModel from "../models/crudModels.js"

//crud add task
export const taskAdd = async (req,res) => {


    // console.log(req.body.status);
    

    try { 
        const {tasktitle,usertask,taskdate,status} = req.body

        if(!tasktitle || !usertask || !taskdate || !status){
            res.status(404).json({msg:"Data Not Filled"})
            return
        }
        
        const checkTitle = await crudModel.findOne({tasktitle})

        if(checkTitle){
            res.status(404).json({msg:"Already this title is Used"})
            return
        }

        const add = await crudModel.create({tasktitle,usertask,taskdate,status})

        res.status(201).json({msg:"Successfully Task Added"})


    } catch (error) {


        console.log('Error',error);

        res.status(500).json({msg:error.message})
        
        
    }

}


//search task -crud

export const gettasks = async(req,res)=>{


    try {

       const getdata = await crudModel.find()
       
       res.status(200).json({msg:"Success",getdata})
        
    } catch (error) {
        
        console.log('Error',error);

        res.status(500).json({msg:error.message})
    }

}





//crud delete task

export const deleteTask = async (req,res)=>{


   try {

    const {userid} = req.params

    const deleteproess = await crudModel.findByIdAndDelete(userid)
    
     res.status(200).json({msg:"Deleted Successfully"})

   } catch (error) {

       console.log('Error',error);

        res.status(500).json({msg:error.message})
    
   }
  

}

// crud - update task
export const updateTask = async (req,res)=>{
    try {

        const {userid} = req.params

       const {tasktitle,usertask,taskdate,status} = req.body

        if(!tasktitle || !usertask || !taskdate || !status){
            res.status(404).json({msg:"Data Not Filled"})
            return
        }

        const update = await crudModel.findByIdAndUpdate(userid,{tasktitle,usertask,taskdate,status},{returnDocument:"after",runValidators:true})

        res.status(200).json({msg:"Successfully Updated"})
        
    } catch (error) {

               console.log('Error',error);

        res.status(500).json({msg:error.message})
        
    }
}