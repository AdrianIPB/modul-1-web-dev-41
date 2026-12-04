//data type to store data (data structure)

let arr1 = []; //empty array
let arr2 = new Array(); // method to add array.

let letterArr = ['A', 'B', 'C', 'D']; // each lineup has its index [index-0, index-1, index-2, ...]
let numArr = new Array(1, 2, 3);
console.log(letterArr[1]); //if letterArr[100/beyond the array's limit] -> undefined.
let b = letterArr.length; //counts the length of the array
console.log(b);

//Update / overwrite data:
let food = ['pasta', 'carbon', 'carrot'];
food[2] = 'spaghetti'; //updates the 'carrot' data to 'spaghetti'
food[7] = 'Breks'; //still added into the array but leaves empty items.
console.log(food);

//Delete data:
const games = ['Bling', 'Blong', 'Blung', 'Gamer', 'Grams'];
delete games[0,1,2,3]; //using games[0,1,2,n] only overwrites the last index.
console.log(games);

//Array methods: a built-in function to easily manipulate data.

// .push() : adds new items on the last index of an array
const numArr1 = [1, 2, 3, 4, 5];
numArr1.push(999);
console.log('result of .push():', numArr1);

// .unshift() : adds new items on the first index of an array
const numArr2 = [1, 2, 3, 4, 5];
numArr2.unshift(999);
console.log('result of .unshift():', numArr2);

// .shift() : deletes items on the first index of an array
const numArr3 = [1, 2, 3, 4, 5];
numArr3.shift();
console.log('result of .shift():', numArr3);

// .pop() : deletes items on the last index of an array
const numArr4 = [1, 2, 3, 4, 5];
numArr4.pop();
console.log('result of .pop():', numArr4);

// .splice() : adds, changes, deletes items in an array
// .splice(startIndex, totalDataToDelete, newData, newData, newData, .....)
const fruity = ['grapes', 'boom watermelon', 'capriot'];
fruity.splice(2, 1);
console.log(fruity);

const brand = ['Rolex', 'Ipod', 'Samsung'];
brand.splice(1,1,'Termins','Weezer'); //newData is added from where startIndex is at.
console.log(brand);

const brand2 = ['Rolex', 'Ipod', 'Samsung'];
brand2.splice(0, 0, 'Wisu', 'Marks') //newData is added before the startIndex IF no data is deleted
console.log(brand2);

// .concat() : Combines two arrays into one union.

const angka1 = [1, 2, 3];
const angka2 = [4, 5, 6];
const combArr = angka1.concat(angka2);
console.log(combArr);

// .slice() : Just like a method for a string.

const sliceArr = ['A', 'B', 'C', 'D'];
// console.log(sliceArr.slice(0, 3)); //'D' is removed. .slice(startIndex, lastIndex-1) the only array that's left.

//.slice relearn:
const word = 'Welcome to Roscaelifer';
console.log(word.slice(0, 11) + 'Deserted Zone');


