// CALLBACK

// Indirect Callback.

/* Simple Example. */
/* 
function sum(num1, num2, cb) {
  return cb(num1 + num2); //calls the output function: Output(5 + 3);
}

//output(5+3) will be called for result parameter
function output(result) {
  return result;
}

console.log(`indirect callback: ${sum(5, 3, output)}`);

// Direct Callback.

function sum2(num1, num2, cb) {
  return cb(num1 + num2); //argument 'cb' calls the output function: output(result) | result = num1 + num2;
}

//output(5+3) will be called for result parameter
console.log(
  sum2(5, 3, function (result) {
    return result;
  }),
);

//alternative

console.log(
  sum2(5, 3, (result) => {
    return result;
  }),
);
 */

/* 
array.forEach((value/item, index) => {})
array.map((value/item, index) => {})
array.filter((value/item, index) => {})
*/

//Delete Item Cart -> Get Item Car.

const carts = ["shirt", "shoe", "pants"];

function DeleteItem(callback) {
  setTimeout(() => {
    carts.pop();
    callback(); //invokes a function parameter.
  }, 2000);
}

function GetItem() {
  setTimeout(() => {
    console.log(carts);
  }, 1000);
}

// DeleteItem();
// GetItem();
//DeleteItem won't work due to the timeout duration longer than GetItem.

DeleteItem(GetItem); //GetItem is invoked by callback(), acts as a parameter.
