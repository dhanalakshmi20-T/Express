var express = require('express');
var product = require('./product');
var bodyParser = require('body-parser');

var app = express();
var productList = product.getProducts();

app.use(bodyParser.json());

app.get("/hello", (req, res) => {
    res.send("Hello world");
});

app.get("/products", (req, res) => {
    res.send(productList);
});

app.post("/add", (req, res) => {
    var newproduct = req.body;
    productList.push(newproduct);
    res.send("Product added successfully");
});

app.delete("/delete/:pid", (req, res) => {
    var id = req.params.pid;
    var index = productList.findIndex(i => i.productId == id);
    if (index == -1) {
        res.send("Product not found");
    } else {
        productList.splice(index, 1);
        res.send("Product deleted successfully");
    }
});

app.put("/update/:pid", (req, res) => {
    var id = req.params.pid;
    var index = productList.findIndex(i => i.productId == id);
    if (index == -1) {
        res.send("Product not found");
    } else {
        productList.splice(index, 1, req.body);
        res.send("Product updated successfully");
    }
});

app.get("/filter/:price", (req, res) => {
    var price = req.params.price;
    var newpro = productList.filter(i => i.productPrice < price);
    res.send(newpro);
});

app.get("/minmax", (req, res) => {
    var { min, max } = req.query;
    var filtered = productList.filter(i => i.productPrice > min && i.productPrice < max);
    res.send(filtered);
});

app.get("/category", (req, res) => {
    var { item } = req.query;
    var product = productList.filter(i => i.productCategory.toLowerCase() === item.toLowerCase());
    res.send(product);
});

var port = 4300;
app.listen(port, () => {
    console.log(`Server running at: http://localhost:${port}`);
});
