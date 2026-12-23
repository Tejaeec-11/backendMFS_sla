
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true
    },
    category: String,
    stock: Number,
    rating: {
        type: Number,
        min: 0,
        max: 5
    }
}, { timestamps: true });

const productModel = mongoose.model("products", productSchema);

export default productModel;

//Requirement: Create a product schema containing product name, price, category, stock and rating.
// Explanation
// Code	Explanation
// productName	Stores product name.
// type: String	Product name is text.
// price	Stores product price.
// type: Number	Price is numeric.
// required: true	Product name and price are mandatory.
// category	Stores product category.
// stock	Stores available quantity.
// rating	Stores product rating.
// min: 0	Minimum rating is 0.
// max: 5	Maximum rating is 5.
// Example:
// rating: 4.5