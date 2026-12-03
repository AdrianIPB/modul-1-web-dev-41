// Primitive
// - String
// - Number
// - Boolean (true & false)
// - Undefined / null
// use 'typeof' to identify the variable's type.

// String: '...' / "..." / `...`
let campusName = "Purwadhika";
console.log(typeof campusName);
let numRandom = 55;
console.log(typeof numRandom);

// Number:
let score = 100;
let float = 4.32;
console.log(typeof score);
console.log(typeof float);

// Boolean:
const isGood = true;
const isBad = false;

console.log(typeof isGood);
console.log(typeof isBad);
// Undefined & Null:

let timeStart;
let timeEnd = null;
console.log(typeof timeStart);
timeStart = 10;
console.log(typeof timeEnd);

console.log("\n---STRING TEMPLATE---\n");

let fullName = "Jason";
let address = "STK";
let age = 30;
console.log("My name is", fullName + ".", "I live in " + address);

//Literal string | use `....`.
console.log(
  `Hello, I am ${fullName}. I live in ${address}. I am also ${age} years old.`,
);
