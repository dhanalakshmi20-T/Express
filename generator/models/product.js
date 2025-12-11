var mongoose = require('mongoose');

var productSchema = new mongoose.Schema({
    productName: String,
    productDescription: String,
    productPrice: Number,
    productCategory: String,
    productImage: String
})

module.exports = mongoose.model("product", productSchema);