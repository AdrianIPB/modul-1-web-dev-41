// 1 and 2.

let length = 5;
let width = 3;
const area = length * width;
const perimeter = 2 * length + 2 * width;
console.log("Jawaban Soal 1.", area);
console.log("Jawaban Soal 2.", perimeter);

// 3.

let rad = 5;
let phi = 22 / 7;
let diameter = 2 * rad;
let circumference = phi * diameter;
let circularArea = phi * rad ** 2;
console.log(
  "circumfence of the circle: " + circumference,
  "area of the circle: " + circularArea,
);

// 4.

let angle1 = 80;
let angle2 = 65;
let angle3 = 180 - (80 + 65);
console.log(`Sudut segi tiga yang hilang adalah: ${angle3}`);

// 5.

let totalDay = 400;
const year = Math.floor(totalDay / 365); //mencari x tahun.
const yearRemain = totalDay % 365; //sisa hari setelah 'year'.

const month = Math.floor(yearRemain / 30); //sisa hari yang bisa dikonversi ke bulan.

const dayRemain = yearRemain % 30; //dicari sisa hari dari satu bulan.
console.log(year + " year", month + " month", dayRemain + " day");

// 6.

const date1 = new Date("2022-01-20");
const date2 = new Date("2022-01-31");
const date1Get = date1.getDate();
const date2Get = date2.getDate();
const differ = date2Get - date1Get;
if (differ < 0) {
  console.log("Date Difference: " + -1 * differ);
} else {
  console.log("Date Difference: " + differ);
}
