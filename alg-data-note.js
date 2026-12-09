//  NOTE:
// It all starts by understanding the code using human language.

// Understand -> Strategize -> Implement -> Pseudocode -> Coding.

/* 
Find the largest number input from an array 
*/

/*

Pseudoode:  
Input: [5, 2, 9, 1, 7];
Output: 9.

1. Loop & scan all elements.
2. If the found element is bigger than the previous elements.
3. On each iteration, every number is placed in a variable to compare each element from the array.

*/

function largeNum(number, ...array) {
  //rest parameter. Has to be at the very back of the parameter.
  console.log("Input:", array);
  return Math.max(...array); //spread operator: when used as an argument.
}

// console.log(largeNum(1, 2, 3, 4, 5));

const arr = [5, 3, 7, 9, 1];

const mappedArr = arr.map((num) => {
  return num*2; //applies to all values in the array.
});

console.log(mappedArr);


// const sum = (a,b) => a*b;
// const total = (a,b) => {
//     for(let i = 0;i<total.length; i++){
//         sum(a,b);
//        const sum2 =  sum(sum,2);
//        return sum2;
//     }
// }

// console.log(total(1,2));


/* |---- DATA STRUCTURE ----| */

//generic stack.
