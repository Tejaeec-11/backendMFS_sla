const arr = [] //Create an empty array,This array temporarily stores student data,When you add a student, the object gets pushed into this array.

const falback=[//This is sample student data,You use it when your main arr is empty.
  { id: 1797398714500, name: 'Node', mobile: 435435435 },
  { id: 1797398718720, name: 'Node', mobile: 43546456567 },
  { id: 1797398723133, name: 'React', mobile: 43546456567 },
  { id: 1797398726736, name: 'HTML', mobile: 43546456567 }
]
//post post,put body data send next params header
export const addingStudentsData = (req,res)=>{
    console.log(req.headers.authorization);
   const {name,mobile} = req.body//Suppose you send this JSON in Thunder Client: add data post in body ,json

    if(!name || !mobile){//if If name or mobile is missing, send an error response and stop the function.
        res.status(404).json({msg:"Data is Invalid"})
        return
    }//else Date.now() generates a timestamp to use as the ID.
const obj = {id:Date.now(),name,mobile}
arr.push(obj)//Adds the new student object into the array.
  console.log(arr);//Sends a success response to Thunder Client.
    res.status(201).json({msg:"Successfully Added into Array",datas:req.headers.authorization})
}
//get
export const getStudentsData = (req,res)=>{
if(arr.length==0){//if Check whether the array is empty.
        res.status(404).json({msg:"No Datas Found"})//If empty, send No Datas Found.
        return
    }//else Otherwise, send all student data using res.json().
res.status(200).json({arr})
}

//params=getbyid,put to update/api/students/getbyid/1797398723133,req.params gets the dynamic value from the URL,This function gets one student using their ID.
export const getById = (req,res)=>{//   console.log(req);
const {userid} = req.params//console.log(userid);
//console.log(arr);
const datasget = arr.length == 0 ?falback.find((e)=>e.id==userid):arr.find((e)=>e.id==userid)//ind() searches for the student whose ID matches the given ID.
console.log(datasget);
if(!datasget) {
    res.status(404).json({msg:"No Datas found"})
    return
}
res.status(200).json({datasget})
}

//query = /api/students/getbyQuery?name=Teja&course=MERN ,req.query gets query parameters from the URL
export const getByquery = (req,res)=>{
     console.log(req.query);
    }
  // c.l req.query.name
//c.l req.query.course