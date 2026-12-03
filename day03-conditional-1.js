// CONDITIONAL Statements

const age = 16;
if(age >= 17){
    console.log('consent accepted.');
    
}
else if(age == 16)console.log('no drink');

const totalPrice = 100000;
const paymentCustomer = 50000;

if(paymentCustomer > totalPrice){
    console.log('payment success.');    
}
else{
    console.log('payment failed');
    
}

let score = 75;

if(score >= 90){
    console.log('Grade A');
}
else if(score > 80){
    console.log('Grade B');    
}
else if(score >= 70){
    console.log('Grade C');
}
else{console.log('git gud');
}

//Switch conditional: only for fixed value.

const grade = 1;

switch(grade){
    case 1:
        console.log('you pass');
        break;
    case 2:
        console.log('you fail');
        break;
    default:
        break;
}

//Logical Operator.
/* 
AND (&&)
OR (||)
NOT (!)
 */
// NOTE: String(1) turns 1 to '1'. Number('1') turns string '1' to number 1.
// parseInt(): only takes numbers from a string at the very left index No numbers = NaN. 
// Number(): If there's a letter in a string, it'll be NaN

console.log(String(123) == '123' && 10 === '10' && Number('1') === '1');

console.log(parseInt('33love3to5'));
console.log(Number('123abc'));

console.log('abc' === 'ABC' && (1 === 1 || 10 == 10)); //calculated from left -> right
console.log('abc' == 'ABC'); //strings are case sensitive.
