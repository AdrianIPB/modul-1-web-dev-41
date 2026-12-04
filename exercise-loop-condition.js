//1.
console.log("Soal 1.");

let num;
num = 25;

if (num % 2 == 1) {
  console.log(num + " is an odd number");
} else {
  console.log(num + " is an even number");
}

//2.
console.log("\nSoal 2.");

// let num2;
// num2 = 177;
// 2, 3, 5, 7

// for(let i = 2; i < num2; i++){
//     if(num2 % i == 0){
//         console.log(num2, 'is a non-prime.');
//         break;
//     }

// }
// console.log("it's a prime.");

let num2;
num2 = 6;
let primeNum = true;
// 2, 3, 5, 7

for (let i = 2; i < num2; i++) {
  if (num2 % i == 0) {
    primeNum = false;
    break;
  }
}

if (primeNum == true) {
  console.log(num2 + " is a prime number.");
} else {
  console.log(num2 + " is not a prime number.");
}

//3.
console.log("\nSoal 3.");

let num3, result;
num3 = 3;
result = 0;
for (i = 1; i <= num3; i++) {
  result = result + i;
  //result += i;
}
console.log(`count from 1 to ${num3} = ` + result);

//4.
console.log("\nSoal 4.");

let num4, expoSum;
num4 = 6;
expoSum = 1;

for (i = 1; i <= num4; i++) {
  expoSum *= i;
}
console.log(`factorial of ${num4} using *= gives:`, expoSum);

//5.
console.log("\nSoal 5.");

// let num5, a, b, fiboRes; //quadrant
// num5 = 10;
// a = 0;
// b = 1;
// for(i = 1; i <= num5; i++){
//     a = b;
//     b += a;
//     console.log(a, b);

// }

let num5, a, b, fiboRes;
num5 = 15;
a = 0;
b = 1;
//a and b are counted as the first sequence.
for (i = 1; i <= num5; i++) {
  fiboRes = a + b;
  b = a;
  a = fiboRes;
  console.log(`deret ke-${i} = ${fiboRes}`); //Testing
}
console.log(`Hasil deret fibonacci ke-${i - 1} adalah ${fiboRes}`);
