// Function : a variable which contains codes to simplify and be reusable.

// Declaration
function greeting() {
  console.log("Hello");
}

// Expression
const welcome = function () {
  console.log("welcome");
};

// Function Arrow
const printOut = () => {
  console.log("hello");
};

// Execution
greeting();
welcome();
printOut();

// Function with Params/Parameter :

// function Greeter(param1, param2){
//     console.log(`Hello ${param1}. This is ${param2}.`);
// }
// Greeter(param1, param2)
// Greeter(param1, param2)
// Greeter(param1, param2)

function Greeter(name) {
  console.log(`Hello ${name}`);
}
Greeter("Solev");
Greeter("Vort");
Greeter("Saps");

// Learning Curve :

// Scope Function :
const numberAddict = (par1, par2) => {
  let resulter = par1 * par2;

  return resulter; //the output of the function.
};
console.log(numberAddict(3, 4));

function PrintData() {
  const fullName = "Ish13c";
  const address = "Poland";

  return [fullName, address];
}

//Executing a function with an array
const fullNameData = PrintData();
console.log(fullNameData[0]);
console.log(fullNameData[1]);

//Destructuring Array
const [a, b] = PrintData(); // Changes the array of [a, b] to [fullName, address].
console.log(a);
console.log(b);
