const products = [
    {
        productId: "1",
        productName: "Organic Apple",
        productDescription: "Freshly picked organic apples from local farms.",
        productPrice: 120,
        productCategory: "Fruits"
    },
    {
        productId: "2",
        productName: "Whole Wheat Bread",
        productDescription: "Soft and healthy bread made from 100% whole wheat flour.",
        productPrice: 60,
        productCategory: "Bakery"
    },
    {
        productId: "3",
        productName: "Almond Milk",
        productDescription: "Sugar-free almond milk rich in calcium and vitamin E.",
        productPrice: 180,
        productCategory: "Beverages"
    },
    {
        productId: "4",
        productName: "Fresh Tomatoes",
        productDescription: "Juicy and fresh tomatoes grown without pesticides.",
        productPrice: 50,
        productCategory: "Vegetables"
    },
    {
        productId: "5",
        productName: "Dark Chocolate Bar",
        productDescription: "70% cocoa dark chocolate bar for true chocolate lovers.",
        productPrice: 90,
        productCategory: "Snacks"
    }
];

function getProducts() {
    return products;
}

module.exports = { getProducts };
