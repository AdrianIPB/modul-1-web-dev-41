//  SOAL 1.
/* 
 Create a function to merge two array of student data and remove duplicate data
● Student data : name & email
● Example : 
Array1 → [
{ name: ‘Student 1’, email : ‘student1@mail.com’  }, 
{ name: ‘Student 2’, email : ‘student2@mail.com’  }
]
Array2 → [
{ name: ‘Student 1’, email : ‘student1@mail.com’  }, 
{ name: ‘Student 3’, email : ‘student3@mail.com’  }
]
● Result : 
ArrayResult → [
{ name: ‘Student 1’, email : ‘student1@mail.com’  }, 
{ name: ‘Student 2’, email : ‘student2@mail.com’  },
{ name: ‘Student 3’, email : ‘student3@mail.com’  
*/
/* ------------------------------------------------------------------ */

type Student = {
  name: string;
  email: string;
};

const dataMerge = (data: Student[], data2: Student[]): Student[] => {
  let daftarBox: Student[] = [];
  for (let i = 0; i < data.length; i++) {
    daftarBox.push(data[i], data2[i]);

    if (data[i].name === data2[i].name) {
      daftarBox.pop();
    }
  }

  return daftarBox;
};

const register1: Student[] = [
  { name: "Student 1", email: "student1@mail.com" },
  { name: "Student 2", email: "student2@mail.com" },
];
const register2: Student[] = [
  { name: "Student 1", email: "student1@mail.com" },
  { name: "Student 3", email: "student3@mail.com" },
];

console.log(dataMerge(register1, register2));

/* ------------------------------------------ */

// class User {
//     protected name: string;
//     public email: string;

//     constructor(name: string, email: string){
//         this.name = name;
//         this.email = email;
//     }
// }
// class Student extends User{

//     constructor(name:string, email:string){
//         super(name, email);
//     }
// }

// const arr1 = new Student("test", 'test2');
// const arr2 =

// console.log(arr1);
