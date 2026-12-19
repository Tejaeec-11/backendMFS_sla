
import express from 'express'

const router = express.Router()

let products = [
    {
        id: 1, name: "Samsung Mobile",category: "mobile", price: 15000
    },
    {
        id: 2, name: "iPhone", category: "mobile", price: 50000
    },
    {
        id: 3,name: "HP Laptop", category: "laptop", price: 45000
    },
    {
        id: 4,name: "Dell Laptop",category: "laptop", price: 55000
    }
]

// GET - Get all products
router.get("/", (req, res) => {

    const category = req.query.category

    if (category) {
        const filteredProducts = products.filter(
            (p) => p.category === category
        )

        return res.json(filteredProducts)
    }

    res.json(products)
})

// GET - Get product by ID using req.params
router.get("/:id", (req, res) => {

    const id = Number(req.params.id)

    const product = products.find((p) => p.id === id)

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        })
    }

    res.json(product)
})

// POST - Add product using req.body
router.post("/", (req, res) => {

    const newProduct = {
        id: products.length + 1,
        name: req.body.name,
        category: req.body.category,
        price: req.body.price
    }

    products.push(newProduct)

    res.json({
        message: "Product added successfully",
        product: newProduct
    })
})

export default router
