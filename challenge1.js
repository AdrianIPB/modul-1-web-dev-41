// input 6287822114455 / 6287822113
// output '6287822114***' / '6287822***'

/* Primitive code */
// const phoneNum = "6287822114455";
const phoneNum2 = "6283325634522";

// console.log(phoneNum.replace(phoneNum.slice(10, 13),"***"));
const pho2 = phoneNum2.slice(0, -3);
console.log(pho2 + "***");


/* true answer */
//1
const phoneNum3 = 6287822114455;
//2
const phoneNumToString = phoneNum3.toString();
//3
const showPhoneNum = phoneNumToString.slice(0,phoneNumToString.length-3)

console.log(showPhoneNum + "***");
