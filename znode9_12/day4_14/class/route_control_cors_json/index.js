// //class1 create server used express nodemon o/p npm run dev =  http://localhost:5000

import express from 'express'
import dotenv from 'dotenv'

// dotenv.config()//port config venu 
// const app = express()//expressin or statement use pannala server used express

// const PORT = process.env.PORT || 3000//config 

// app.listen(PORT,()=>{//listen panna
//     console.log(`Server Running on http://localhost:${PORT}`);
// })
//======================================================================================

//class2 cereate api, end point  o/p /api/users=// http://localhost:5000/api/users

import cors from 'cors'

dotenv.config()//port config venu 
const app = express()//expressin or statement use pannala server used express

const PORT = process.env.PORT || 3000//config 

app.use(cors())//for froend 5000= backend 5001 
app.use(express.json())//json string to text,text to ""

app.get("/api/users",(req,res)=>{//single point route . method type ("create path",()=>{}handler function , argu 2 req,repond)
console.log(req);// http://localhost:5000/api/users paste in thunderclient
//res.send("all users")// 1st api run in thunder
res.json([ //2nd api
  {
    "name": "Paneer Butter Masala",
    "price": 240
  },
  {
    "name": "Chicken Biryani",
    "price": 280
  },
  {
    "name": "Crispy Veg Burger",
    "price": 149
  },
  {
    "name": "Cold Coffee",
    "price": 120
  }
]) 

})// 2nd api

app.listen(PORT,()=>{//listen panna
    console.log(`Server Running on http://localhost:${PORT}`);
})
