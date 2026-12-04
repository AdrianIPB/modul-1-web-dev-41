//Looping an array

const fruits = ["grapes", "oranges", "banana"];

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

//for ... of loop.

const drink = ["tea", "herbal beverage", "teller"];

for (let item of drink) {
  console.log(item);
  //break; //stops the loop from the first index.
}
//item variable indicates the items within the array.
//can use 'break' to stop the loop.

// .forEach((variable1 = value/item, variable2 = index/idx)) : cannot return a new array
const numbers = [20, 40, 100];

numbers.forEach((value, index) => {
  console.log("value of the array. " + value);
  console.log("value of the index. " + index);
});

// .map : Can return a new array

const newNumbers = numbers.map((item, index) => {
  return item*2; //returns all items of the previous array to a new one.
});
console.log(`Using .map() method, output from ${numbers} is `+ newNumbers);

//returning the array value/item using .forEach() method will extract an unidentified output.
const tempNum = numbers.forEach((value, index) => {
  return value;
});
console.log(tempNum);

// .filter : filters on which data in an array to be extraced.

const alphabets = ["a", "b", "c", "d", "e", "a"];

const filterAlp = alphabets.filter((item, index) => {
  if (item === "a") return item;
});
console.log(filterAlp);

