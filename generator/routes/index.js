var express = require('express');
var router = express.Router(); // only routing

/* GET home page. */
// router.get('/', function(req, res, next) {
//   res.render('index', { title: 'Express' });
// });

var product = require('../models/product');
var cart = require('../models/cart');
var wishlist = require('../models/wishlist');

router.get("/products", (req, res) => {
  product.find()
    .then((data) => res.send(data))
    .catch((err) => console.log(err))
})

router.post("/add", (req, res) => {
  var newproduct = new product(req.body);
  newproduct.save()
    .then(() => res.send({ "Status": "Product added" }))
    .catch(() => res.send({ "Status": "Something went wrong" }))
})

router.delete("/delete/:pid", (req, res) => {
  var pid = req.params.pid;
  product.findOneAndDelete({ _id: pid })
    .then(() => res.send({ "Status": "Product deleted" }))
    .catch(() => res.send({ "Status": "Something went wrong" }))
})

router.post("/addmany", (req, res) => {
  product.insertMany(req.body)
    .then(() => res.send({ "Status": "Products added" }))
    .catch(() => res.send({ "Status": "Something went wrong" }))
})

router.patch("/update/:pid", (req, res) => {
  var pid = req.params.pid;
  product.findOneAndUpdate({ _id: pid }, { ...req.body })
    .then(() => res.send({ "Status": "Product updated" }))
    .catch(() => res.send({ "Status": "Something went wrong" }))
})

router.put("/updateall/:pid", (req, res) => {
  var pid = req.params.pid;
  product.findOneAndUpdate({ _id: pid }, { ...req.body })
    .then(() => res.send({ "Status": "Product updated" }))
    .catch(() => res.send({ "Status": "Something went wrong" }))
})

router.post("/addtocart", (req, res) => {
  var c1 = new cart(req.body);
  c1.save()
    .then(() => res.send({ "Status": "added to cart" }))
    .catch(() => res.send({ "Status": "Something went wrong" }))
})

router.get("/cartitems/:uid", (req, res) => {
  var uid = req.params.uid;
  cart.find({ userId: uid })
    .then((data) => res.send(data))
    .catch((err) => res.send(err))
})

router.get("/paging", (req, res) => {
  var { page, limit } = req.query;
  var skipnum = (page - 1) * limit;
  product.find().skip(skipnum).limit(limit)
    .then((data) => res.send(data))
    .catch(() => res.send("No data"))
})

router.get("/sortproducts", (req, res) => {
  var { orderby, order } = req.query;
  var sortObj = { [orderby]: order == 'asc' ? 1 : -1 }
  product.find().sort(sortObj)
    .then((data) => res.send(data))
    .catch(() => res.send("No data"))
})

router.post("/addtowishlist", (req, res) => {
  var w1 = new wishlist(req.body);
  w1.save()
    .then(() => res.send({ "Status": "added to wishlist" }))
    .catch(() => res.send({ "Status": "Something went wrong" }))
})

router.get("/wishlistitems/:uid", (req, res) => {
  var uid = req.params.uid;
  wishlist.find({ userId: uid })
    .then((data) => res.send(data))
    .catch((err) => res.send(err))
})

router.delete("/deletecartitems/:uid/:pid", (req, res) => {
  var uid = req.params.uid;
  cart.deleteOne({ userId: uid, _id: req.params.pid })
    .then(() => res.send({ "Status": "Removed from cart" }))
    .catch(() => res.send({ "Status": "Something went wrong" }))
})

router.delete("/deletewishlistitems/:uid/:pid", (req, res) => {
  var uid = req.params.uid;
  var pid = req.params.pid;
  wishlist.deleteOne({ userId: uid, _id: pid })
    .then(() => res.send({ "Status": "Removed from wishlist" }))
    .catch(() => res.send({ "Status": "Something went wrong" }))
})

module.exports = router;
