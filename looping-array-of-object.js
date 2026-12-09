const products = [
  { name: "Ramen", price: 3100 },
  { name: "Banana Split", price: 20000 },
];

console.log(products);

console.log(products[0]);
console.log(products[0].name); //only calls an array with 'name' property.
console.log(products[0]["price"]); //alternative method.

console.log("\nUsing looping...");

for (let i = 0; i < products.length; i++) {
  console.log(products[i].name);
  console.log(products[i].price);
};

//Using for... of loop
for (let buyProduct of products) {
  console.log(buyProduct.name);
  console.log(buyProduct.price);
};

//Using forEach method
products.forEach((giveProduct) => {
  console.log(giveProduct.name);
  console.log(giveProduct.price);
});
