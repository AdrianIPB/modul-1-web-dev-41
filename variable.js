// Variables: To input data.
// Syntax: var <NAME>.
/*  
Variable Name Rules:
    1. camelCase, PascalCase, snake_case.
    2. Tidak boleh ambigu. Be descriptive.
    3. No numbers and special characters on variables.
    4. Allowed special chars: $ and _
*/

var num;
var employee_name;
var carSales;
var ChartValue;

num = 2 + 5;
employee_name = "Fabel Marton,";
carSales = num % 10;
ChartValue = 100 * carSales;

console.log(
  "Mister",
  employee_name,
  "your sale is",
  carSales,
  "and your chart value is:",
  ChartValue,
);

console.log("\n---------------------\n");

/*
Variable rules:
                            var |   let   | const
duplicate variables?        v       x       x
isi variable bisa diubah?   v       v       x
has scope rule?             x       v       v
*/

var score1 = 100;
var score1 = 200;
console.log("Using var overwrites score1 to", score1);
//const name1 = 'his';
//const name1 = 'hus';
// Cannot redeclare the same const variable with different value.

// const score2 = 100;
// score2 = 90;
// console.log(score2);
//immediate error because const is absolute and cannot bechanged.

// scope function '{  }'
// var will overwrite the value with the inside of the scope 'sawuk'.
// let and const won't overwrite the value. The output will be 'mal'.
const teamName = "Mal";
{
  const teamName = "Sawuk";
  console.log("first output: ", teamName); //let and const  == sawuk, var == Sawuk
}
console.log("second poutput: ", teamName); //let and const == mal, var == Sawuk


