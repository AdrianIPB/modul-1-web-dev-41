//BREAK     : To stop a loop.
//CONTINUE  : To continue a loop.

//BREAK Example:

// console.log("Break");
// for(let i=5; i<=10; i++){
//     console.log(i);
//     if(i === 7) break;
// }

// console.log("Continue");
// //CONTINUE Example:
// for(let i = 5; i<=10; i++){
//     if(i === 7) continue; //skips the later tasks and goes back to loop.
//     console.log(i);

// }

//Challenge 1.

// const wordStr = "Belajar WebDev";
// const letter = wordStr.length; //change the string into a number of total index [space included]

// for(i = 0; i < letter; i++){
//     console.log(wordStr[i]); //<variablename>[index]
// }

//Challenge 2.

const wemStr = "Zethnic Alpha";
// console.log(wemStr.indexOf('a'));
const lettStr = wemStr.length;
const findChar = "a"; //Case Sensitive.
console.log("Using indexOf method: " + wemStr.indexOf("a"));

for (i = 0; i < lettStr; i++) {
  if (findChar == wemStr[i]) {
    console.log(i);
    break;
  }
}
