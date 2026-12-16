
import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import productRoutes from './routes/productRoutes.js'

dotenv.config()

const app = express()

const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.use("/products", productRoutes)

app.listen(PORT, () => {
    console.log(`Server Running on http://localhost:${PORT}`)
})
// Method	URL	Purpose
// GET	http://localhost:5000/products	All products
// GET	http://localhost:5000/products/1	Product by ID
// GET	http://localhost:5000/products?category=mobile	Filter by category
// POST	http://localhost:5000/products	Add product
   //POST Body → JSON
// {
//     "name": "OnePlus Mobile",
//     "category": "mobile",
//     "price": 30000
// }