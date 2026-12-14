import http from 'http'
import dotenv from 'dotenv'
import osDetails from './osDetails.js'

dotenv.config()

osDetails()

const app = http.createServer()


const PORT = process.env.PORT || 3000


app.listen(PORT,()=>{
    console.log(`Server Running on http://localhost:${PORT}`);
    
})

