var mongoose = require('mongoose');

var wishlistSchema = new mongoose.Schema({
    productName: String,
    productDescription: String,
    productPrice: Number,
    productCategory: String,
    userId: String
})

var user = mongoose.model("wishlist", wishlistSchema);
module.exports = user;