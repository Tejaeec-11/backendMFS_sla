import express from 'express'
import dotenv from 'dotenv'
// import http from 'http'
// console.log(http);

dotenv.config()

console.log(express);

const app = express()

const PORT = process.env.PORT || 3000//for this we need config()

app.listen(PORT,()=>{
   console.log(`Server Running on http://localhost:${PORT}`);
})