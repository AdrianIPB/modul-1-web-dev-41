//1.
console.log("Soal 1.");

let height;
function triNumber(height) {
  for (let i = 1; i <= height; i++) {
    let space = "";
    for (let j = 1; j <= i; j++) {
      space += j + " "; //1 o-> 1 2 o->...
    }
    console.log(space.trim());
  }
}
triNumber(5); //using nested loop like a matrix.
console.log("\nSoal 2.");

//2.
const maxNum = function (...array) {
  //use '...' in the parameter to create an array.
  let perimeter = array[0]; //As the first pin point for a comparison with other arrays.
  for (let i = 0; i < array.length; i++) {
    if (array[i] > perimeter) {
      //1. 10 > 10 x, 2. 55 > 10 -> perimeter = 55, ... 79 > 32 ends the loop.
      perimeter = array[i];
    }
  }
  return perimeter;
};

console.log(maxNum(10, 55, 79, 32));

//3.

console.log("\nSoal 3.");

const triCount = function (height) {
  let adder = 1; //is to calculate the numbers in the matrix.
  for (let i = 1; i < height; i++) {
    let space = "";
    for (let j = 1; j <= i; j++) {
      space += +adder + " ";
      adder++; //increment throughout the loop. Won't be reset to 1.
    }
    console.log(space.trim());
  }
};
triCount(5); //using nested loop like a matrix.

//4.
console.log("\nSoal 4.");
let n;
let resArr = []; //using an array for an easily visualized output.
const bellFunct = function (n) {
  for (let i = 1; i <= n; i++) {
    if (i % 3 == 0 && i % 5 == 0) {
      //console.log("FuzzBuzz");
      resArr.push("FuzzBuzz");
      continue;
    } else if (i % 5 == 0) {
      //console.log("Buzz");
      resArr.push("Buzz");
      continue;
    } else if (i % 3 == 0) {
      //console.log("Fuzz");
      resArr.push("Fuzz");
      continue;
    }
    resArr.push(i);
    //console.log(i);
  }
  console.log(resArr.join(", ")); //outside of the loop so it won't be overwritten.
};
bellFunct(15);

//5.
console.log("\nSoal 5.");

let BMI, weight, manHeight;
const bodyMassIndex = function (weight, manHeight) {
  BMI = weight / manHeight ** 2;

  let lessWeight = BMI < 18.5;
  let idealWeight = BMI >= 18.5 && BMI <= 24.9;
  let overWeight = BMI >= 25 && BMI <= 29.9;
  let veryOverWeight = BMI >= 30 && BMI <= 39.9;
  let obesityWeight = BMI > 39.9;

  if (lessWeight) {
    console.log("Less weight");
  } else if (idealWeight) {
    console.log("Ideal");
  } else if (overWeight) {
    console.log("Overweight");
  } else if (veryOverWeight) {
    console.log("Very overweight.");
  } else if (obesityWeight) {
    console.log("Obesity");
  }
};
bodyMassIndex(75, 1.72);

//6.

console.log("\nSoal 6.");

const oddRemover = function (...oddArr) {
  let hasil = [];
  for (let i = 0; i < oddArr.length; i++) {
    // if(oddArr[i] % 2 === 1){
    //     oddArr.shift();
    // }
    // console.log(oddArr[i]);
    if (oddArr[i] % 2 === 0) {
      hasil.push(oddArr[i]); //A method to bring data from array to another array.
    }
  }
  console.log(hasil.join(", "));
};
oddRemover(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

//7.

console.log("\nSoal 7.");

const splitFunc = function (string) {
  return string.split(" ", 2); //when usingn a return, USE console.log to execute.
};

console.log(splitFunc("Hello World"));
// .split(<separator>, limit) A method t split a string into arrays of words.
// Can be limited with a number to determine the amount.
