//1.
console.log("Soal 1.");

let num;

function oddEven(num){
    
    if(num % 2 == 1){
        console.log(num + ' is odd');
    }
    else{console.log(num + ' is even');
    }
}
oddEven(4)

//2.
console.log("\nSoal 2.");

function primeNum(num){
    let primeCheck = true;
    if (num <=0) return;
    for(let i = 2; i < num; i++){
        if (num % i == 0){
        primeCheck = false;
        break;
        }
    }

    if(primeCheck == false)
        {console.log(`${num} is not a Prime Number`);
    }else
        {console.log(`${num} is a Prime Number`);
    }
}
primeNum(7)


//3.

const sumCount = (num) => {
    let total = 0;
    for(i = 1; i<=num; i++){
        total += i;
    }

    return total;
}

console.log(sumCount(5));

//5.

function fiboCount(num){
    let a = 0;
    let b = 1;
    let fiboRes = 0
    for(let i = 1; i<=num; i++){
        fiboRes = a + b;
        b = a;
        a = fiboRes;
    }
    return fiboRes;
}
console.log(fiboCount(15));
