import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import authRoutes from './routes/authRoutes.js'
import connectDB from './config/db.js'

dotenv.config()

connectDB()

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)

const PORT = process.env.PORT || 5000


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})


// http://localhost:5000/api/auth



// You've completed these steps:
// 1. Register – User registration.
// 2. Password hashing – Using bcrypt.
// 3. Login – Checking email and password.
// 4. JWT generation – Creating an authentication token.
// 5. Middleware – Checking the Bearer token.
// 6. Dashboard – Accessing protected user data.
// Important concepts you learned:
// - bcrypt.hash() – Hash password.
// - bcrypt.compare() – Compare password.
// - jwt.sign() – Generate token.
// - jwt.verify() – Verify token.
// - req.headers.authorization – Read authorization header.
// - next() – Move to the next middleware/controller.