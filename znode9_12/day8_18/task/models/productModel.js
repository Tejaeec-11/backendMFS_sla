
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
