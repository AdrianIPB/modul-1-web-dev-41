/* ---Object-Oriented Programming.--- */

// user as an object.
const user = {
  name: "Adrian", // property.
  email: "Adrian@email.com",
  password: "Denhag12345",
};

// profile being declared as a new object.
const profile = new Object();

profile.fullName = "Adrian M.A";
profile.address = "Imperia, Snow District";
profile.hobby = "peacekeeping";

console.log(user);
console.log(profile);

//inserting a method into an object.

const student = {
  greeting() {
    //this is generally a function, but it's a method due to being inside an object.
    console.log("hello friends");
  },
};

student.greeting();

const userProfile = {
  firstName: "Alex",
  lastName: "Kisiel",
  occupation: "Youtuber",
};
console.log(userProfile);

console.log("calls a single property : " + userProfile.firstName);
console.log(userProfile.firstName.lastName); //undefined

console.log(
  "other way to call a single property : " + userProfile["occupation"],
);

// object[<property-name>] can only call one property. If there's multiple, it'll only call the last index.
console.log(userProfile[("firstName", "lastName")]);

// OPTIONAL CHANGING

const user2 = {
  name: "les",
};

console.log(user2?.address?.province);
console.log(user2?.name); //adding '?' is to prevent any error.

/* ---Data mutasi (MUTABLE & IMUTABLE ).--- */
// mutable data can be changed (nonprimitive data).
// imutable data cannot be changed (primitive data).

// IMUTABLE
let fullName = "Vicky S";
fullName[0] = "S"; //cannot be changed/overwritten. Has to be recreated.
console.log(fullName);

//MUTABLE
const fruits = ["Grapes"];
fruits.push("Nanas");
console.log(fruits);

const veggies = ["Broccoli", "Coconut"];
const newVeggies = veggies; //both arrays have a reference type. If one array is changed, the other changes.
newVeggies.push("Kangkung");
console.log("newVeggies array: " + newVeggies);
console.log("veggies array" + veggies);

// Spread operator (used to avoid reference data/type)

{
  const veggies2 = ["Broccoli", "Coconut"];
  const newVeg2 = [...veggies2]; //`...` is a spread operator
  newVeg2.push("Carrot");
  console.log(veggies2);
  console.log(newVeg2);
}

// Object example using spread operator.

const userName = {
  username: "Korulein",
};

const newMember = { ...userName };
newMember.password = "Imperia123";
// newMember.username = 'Solev'; //mutating the previous username with the new one.
console.log(userName);
console.log(newMember);

/* DESTRUCTURING ASSIGNMENT */

const menu = ["chicken", "soda", "rice", "water"];
const [menu1, menu2, menu3] = menu; //menu1 = menu[0] -> menu2 = menu[1] ...
console.log(menu1);
//arrays can be assigned to any variable names outside of the array.

const studentMember = {
  fullStudentName: "Hector",
  studentAddress: "Bintaro",
  studentAge: 30,
  studentGame: "Meteor",
};

const { fullStudentName, studentAddress, studentAge, game } = studentMember;
// MUST USE THE SAME NAME AS THE KEYS/PROPERTIES. otherwise, it will output an undefined response.

console.log(fullStudentName);
console.log(game); //undefined.
