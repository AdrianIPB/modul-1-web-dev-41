// COMPARISON OPERATOR
//     1. ==   [equal in value]
//     2. ===  [equal in value and type]
//     3. !=   [not equal in value]
//     4. !==  [not equal in value and type]

console.log("using / == / you get ", "Hello" == "hello", "when using string.");
console.log(
  "using / === / you get ",
  "Hello" === "hello",
  "when using string.",
);
console.log("number !== number: ",5 !== 5); //false, same number and same type.
console.log("number !== string of a number: ",5 !== "5"); //true, despite same number, the type difference overwrites the boolean.
console.log("number !== diff value number: ",5 !== 8); //true, number difference overwrites the type comparison.
console.log("number != string of a number: ",5 != "5"); //false, it only compares the value and not the type.