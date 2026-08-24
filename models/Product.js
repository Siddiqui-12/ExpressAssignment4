const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    productName: { type: String, required: true },
    price: { type: Number, required: true },
    quality: {
        type: String,
        enum: ["good", "average", "bad"],
        required: true
    },
    quantity: { type: Number, required: true }
});

module.exports = mongoose.model("Product", productSchema);
