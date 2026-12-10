//INTRO AGAIN

let fullName: string = "hello";
let isStateMember: boolean = false;
// let str: Record<number, string> = 43;
let str2: string | number = "miss";

// console.log(str);

console.log(fullName);

function Greeter(user: string, address: string): void {
  //': void' is the return parameter.
  console.log(user, address);
}

function Hello(): [number, string, boolean] {
  return [100, "123", true];
}

console.log(Hello());

// INTERFACE & TYPES:

/* A. INTERFACE */

interface User {
  name: string;
  address: string;
  isMain: boolean;
  username?: string; //optional
}

const personUser: User = {
  //User's property extends to personUser object.
  name: "",
  address: "",
  isMain: false,
};

personUser.username = "hello";

/* B. TYPE */

type StudentData = {
  fullName: string;
  isGraduated: boolean;
};

const student: StudentData = {
  fullName: "",
  isGraduated: false,
};


