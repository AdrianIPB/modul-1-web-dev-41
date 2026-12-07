//1.
console.log("Soal 1.");

const sortNum = function (...array) {
  //use '...' in the parameter to create an array parameter.
  let highest = array[0]; //As the first pin point for a comparison with other arrays.
  let lowest = array[0];
  let totalArr = 0;
  for (let i = 0; i < array.length; i++) {
    if (array[i] > highest) {
      //1. 10 > 10 x, 2. 55 > 10 -> perimeter = 55, ... 79 > 32 ends the loop.
      highest = array[i];
    } else if (array[i] < lowest) {
      lowest = array[i];
    }
    totalArr += array[i];
  }
  let average = totalArr / array.length;
  return [
    "Highest number = " + highest,
    "Lowest number is = " + lowest,
    "Average of the array is = " + average.toFixed(3),
  ];
};
console.log(sortNum(12, 5, 23, 18, 4, 45, 32));
// .toFixed(<num>) to adjust the amount of numbers behind the decimal.

//2.
console.log("\nSoal 2.");

const fruitSort = function (...fruitArr) {
  let secondArr = []; //second array acting like the output array.
  for (let i = 0; i < fruitArr.length; i++) {
    if (i == fruitArr.length - 1) {
      secondArr.push("and " + fruitArr[i]);
      break;
    }
    secondArr.push(fruitArr[i]); //data from fruitArr is transferred into the empty array.
  }
  console.log(secondArr.join(", "));
};
fruitSort("apple", "banana", "cherry", "date");

//3.

console.log("\nSoal 3.");

const secondLow = function (...secondLowArr) {
  let par1 = Infinity; //use Infinity for an easier variable declaration.;
  let secLow = Infinity; //use Infinity;

  for (let i = 0; i < secondLowArr.length; i++) {
    let current = secondLowArr[i];
    if (current < par1) {
      //number exchanging.
      secLow = par1;
      par1 = current;
    } else if (current < secLow && current !== par1) {
      secLow = current;
    }
  }
  return secLow;
};
console.log(secondLow(5, 3, 1, 7, 2, 6));
// console.log(secondLow(1, 50, 100, 30, 44, 10));

//4.
console.log("\nSoal 4.");

const countArray = function (...plusArr) {
  let arr1 = [];
  let arr2 = [];
  let result = 0;
  let resPlus = [];
  for (let i = 0; i < plusArr.length; i++) {
    //splitting the data from the main array into two arrays
    if (i < plusArr.length / 2) {
      arr1.push(plusArr[i]);
    } else {
      arr2.push(plusArr[i]);
    }
  }
  for (let j = 0; j < plusArr.length / 2; j++) {
    //calculation.
    result = arr1[j] + arr2[j];
    resPlus.push(result);
  }
  console.log(arr1.join(", "));
  console.log(arr2.join(", "));
  console.log(resPlus.join(", "));
};
countArray(1, 2, 3, 3, 2, 1);

//5.
// const angka1 = [1, 2, 3];
// const angka2 = [4, 5, 6];
// const combArr = angka1.concat(angka2);
// console.log(combArr);
console.log("\nSoal 5.");

const numAdder = function (n) {
  let arr = [1, 2, 3, 4];
  let sameNum = false; //to determine whether the numbers in the array are the same or not.
  for (let i = 0; i < arr.length; i++) {
    if (n == arr[i]) {
      sameNum = true;
      break;
    }
  }
  if (!sameNum) {
    arr.push(n);
  }
  console.log(arr.join(", "));
};
numAdder(4);
numAdder(7);

//Soal 6.

console.log("\nSoal 6.");

const mixedArray = function (...array_1) {
  let count = 0;
  for (let i = 0; i < array_1.length; i++) {
    if (array_1[i] === Number(array_1[i])) {
      count += array_1[i];
    }
  }
  return count;
};
console.log(mixedArray("3", 1, "string", null, false, undefined, 2));

//7.

console.log("\nSoal 7.");

const interMax = function (maxSize) {
  let interArr = [5, 10, 24, 3, 6, 7, 8];
  let newInterArr = [];
  for (let i = 0; i < maxSize; i++) {
    newInterArr.push(interArr[i]);
  }
  return newInterArr.join(", ");
};
console.log(interMax(5));

//8.
console.log("\nSoal 8.");

const combineArr = function () {
  firstArr = [1, 2, 3];
  secondArr = [4, 5, 6];
  combArr = firstArr.concat(secondArr);
  console.log(combArr);
};
combineArr();

//9.

console.log("\nSoal 9.");

const dupeFinder = function (...array_3) {
  let dupeArr = [];

  for (let i = 0; i < array_3.length; i++) {
    for (let j = i + 1; j < array_3.length; j++) {
      if (array_3[i] === array_3[j]) {
        let duplicateInput = false;

        for (let k = 0; k < dupeArr.length; k++) {
          if (dupeArr[k] === array_3[i]) {
            duplicateInput = true;
            break;
          }
        }

        if (!duplicateInput) {
          dupeArr.push(array_3[i]);
        }
        break;
      }
    }
  }
  console.log(dupeArr.sort((a, b) => a - b));
};
dupeFinder(1, 2, 2, 3, 3, 3, 4, 4, 5);

//Soal 10.

console.log("\nSoal 10.");

const diffArr = function (arr1, arr2) {
  let tempArr = [];
  for (let i = 0; i < arr1.length; i++) {
    let diff = false;
    for (let j = 0; j < arr1.length; j++) {
      if (arr1[i] === arr2[j]) {
        diff = true;
      }
    }
    if (!diff) {
      tempArr.push(arr1[i]);
    }
  }

  for (let i = 0; i < arr2.length; i++) {
    let diff = false;
    for (let j = 0; j < arr2.length; j++) {
      if (arr2[i] === arr1[j]) {
        diff = true;
      }
    }
    if (!diff) {
      tempArr.push(arr2[i]);
    }
  }
  console.log(tempArr);
};
diffArr([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);

// Soal 11.

console.log("\nSoal 11.");

const primFunc = function (...primArr) {
  let resPrim = [];

  for (let i = 0; i < primArr.length; i++) {
    if (
      primArr[i] === null ||
      (typeof primArr[i] !== "object" && typeof primArr[i] !== "function")
    ) {
      resPrim.push(primArr[i]);
    }
  }
  console.log(resPrim);
};
primFunc(1, [], undefined, {}, "string", {}, []);

//soal 12.

console.log("\nSoal 12.");

const dupeCount = function (...dupeArrs) {
  let dupeResult = 0;

  for (let i = 0; i < dupeArrs.length; i++) {
    let isDupe = false;
    for (let j = 0; j < dupeArrs.length; j++) {
      if (i !== j && dupeArrs[i] === dupeArrs[j]) {
        isDupe = true;
        break;
      }
    }
    if (isDupe) {
      dupeResult += dupeArrs[i];
    }
  }
  console.log(dupeResult);
};
dupeCount(10, 20, 40, 10, 50, 30, 10, 60, 10);

//Soal 13.

console.log("\nSoal 13.");

const RockPaperScissor = function (...myChoice) {
  let randomTest = [];
  let computerChoice = [];
  const gameChoice = ["rock", "paper", "scissor"];

  for (let i = 0; i < gameChoice.length; i++) {
    randomTest.push(gameChoice[Math.floor(Math.random() * gameChoice.length)]); //using math.floor(math.random()) to find a random index number from 0 to the array length.

    computerChoice.push(randomTest);
    console.log(`Computer picks ${computerChoice}`);

    break;
  }

  console.log(`You pick ${myChoice}`);

  if (String(myChoice) === String(computerChoice)) {
    console.log("draw");
  } else if (
    (String(myChoice) === "rock" && String(computerChoice) === "paper") ||
    (String(myChoice) === "paper" && String(computerChoice) === "scissor") ||
    (String(myChoice) === "scissor" && String(computerChoice) === "rock")
  ) {
    console.log("you lose");
  } else if (
    (String(myChoice) === "rock" && String(computerChoice) === "scissor") ||
    (String(myChoice) === "paper" && String(computerChoice) === "rock") ||
    (String(myChoice) === "scissor" && String(computerChoice) === "paper")
  ) {
    console.log("You win.");
  } else {
    console.log("Invalid choice. Try again.");
  }
};
RockPaperScissor("rock");

//randomizer test.
const test = [1, 2, 3, 4];
const test2 = [];
for (let i = 0; i < test.length; i++) {
  let indextNumTest = Math.floor(
    Math.random() /* Random floating number from 0 to 1 */ *
      test.length /* possible num 0 <= n < array.length. ADD + 1 if you want to estimate a total number from min to max.*/,
  );
  test2.push(test[indextNumTest]);
}
console.log(test2);
