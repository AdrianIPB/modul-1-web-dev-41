let m = "*";
let rows = 30;
for(i = 1; i <= rows; i++){
    if(i > rows/2){
        console.log(m.repeat(rows-i+1));
        
    }
    else{
   console.log(m.repeat(i));
    }
}

