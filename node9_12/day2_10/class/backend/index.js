//1 create server 
import http from 'http'
import dotenv from 'dotenv'

dotenv.config()

const app = http.createServer()


const PORT = process.env.PORT || 3000

app.listen(PORT,()=>{
    console.log(`server Running on http://localhost:${PORT}`);//every time server on then crtl c stop pannanum 
    
})

