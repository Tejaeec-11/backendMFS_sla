import crudModel from "../models/crudModel.js"

// POST - Add data

export const addingDatas = async (req,res)=>{

    try {

        const {username,userage,usermobile,useremail} = req.body

        if(!username || !userage || !usermobile || !useremail){
            res.status(400).json({msg:"Data Needed"})
            return
        }

        const checkEmail = await crudModel.findOne({useremail})

        if(checkEmail){
            res.status(409).json({msg:"Already In Use"})
            return
        }

        const add = await crudModel.create({username,userage,usermobile,useremail})

        res.status(201).json({msg:"Successfully Created"})

    } catch (error) {

        console.log('error',error)

        res.status(500).json({msg:error.message})

    }
}


// GET - Get all data

export const gettingDatas = async (req,res)=>{

    try {

        const getting = await crudModel.find()

        res.status(200).json({mydatas:getting})

    } catch (error) {

        console.log('error',error)

        res.status(500).json({msg:error.message})

    }

}


// GET - Get one data using ID paras

export const getByIdDatas = async (req,res)=>{

    try {

        const {userid} = req.params

        const getone = await crudModel.findById(userid)

        if(!getone){
            res.status(404).json({msg:"Data Not Found"})
            return
        }

        res.status(200).json({getone})

    } catch (error) {

        console.log('error',error)

        res.status(500).json({msg:error.message})

    }

}


// PUT - Update data

export const updateDatas = async (req,res)=>{

    try {

        const {userid} = req.params

        const {username,userage,usermobile,useremail} = req.body

        if(!username || !userage || !usermobile || !useremail){
            res.status(400).json({msg:"Data Needed"})
            return
        }

        const updatedata = await crudModel.findByIdAndUpdate(
            userid,
            {username,userage,usermobile,useremail},
            {returnDocument:"after",runValidators:true}
        )

        if(!updatedata){
            res.status(404).json({msg:"Data Not Found"})
            return
        }

        res.status(200).json({msg:"Successfully Updated",updatedata})

    } catch (error) {

        console.log('error',error)

        res.status(500).json({msg:error.message})

    }

}


// DELETE - Delete data

export const deletedatas = async (req,res)=>{

    try {

        const {userid} = req.params

        const deleteDatasNew = await crudModel.findByIdAndDelete(userid)

        if(!deleteDatasNew){
            res.status(404).json({msg:"Data Not Found"})
            return
        }

        res.status(200).json({msg:"Successfully Deleted"})

    } catch (error) {

        console.log('error',error)

        res.status(500).json({msg:error.message})

    }

}