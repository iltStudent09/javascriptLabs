const product = {
    name: "Wireless mouse",
    price: 29.99,
    inStock: true,
    tags: ["electronics", "accessories"],
    display() {
        return `${this.name} costs $${this.price}`;
    },
};

console.log(product.display()); // Wireless mouse costs $29.99
console.log("name:", product.name); // Wireless mouse
console.log("tags:", product.tags); // ["electronics", "accessories"]


//add a new property
product.rating = 4.5;
console.log("rating:", product.rating); // 4.5

//delete a property
delete product.inStock;
console.log("inStock:", product.inStock); // undefined

//bracket notation
const key = "price";
console.log("dynamic access:", product[key]); // 29.99