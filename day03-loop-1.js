let max = 10;
let max2 = 0;
// for(initiation; condition; increment)
for (i = 1; i <= max; i++) {
  console.log(i);
}

// while(max2++ < 10){
//     console.log(max2);

// }

// for(i = 2; 1 < i < 10; i++){ // 1 < i < 10 == 1 < i && i < 10.
//     console.log(i);
// }
//the condition create an infinite loop due to the program registers 1 < i as true and then true < 10,
// resulting in a true boolean with no false states

let j = 1;
while(j < 5){
    console.log('hello');
    j++;
}

let m = 0;
let k = 1;
do{
    m += 5;
    console.log(m);
    
}while(k++ < 5);


let x = 0;
do{
    console.log(x);
    x++;
}while(x<0);
// if 'while()' is after do{}, syntax 'inside do{}' is initiated first before the loop condition. 
