var mongoose = require('mongoose');

var cartSchema = new mongoose.Schema({
    productName: String,
    productDescription: String,
    productPrice: Number,
    productCategory: String,
    userId: String
})

var user = mongoose.model("cart", cartSchema);
module.exports = user;