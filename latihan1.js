//1 CONDITIONAL AND LOOP STATEMENTS.

/* 
Parkir tarif:
jam[0] == 5.000
jam[i] += 3.000
*/

// let num = 3.5;
// let numf = Math.round(num); //membulatkan desimal 3.5 = 4.
// console.log(numf);

// A.

// const tarifParkir = function (jamParkir) {
//   let roundJam = Math.ceil(jamParkir);

//   let firstHourPay = 5000;
//   let secondHourPay = 3000;
//   let thirdHourPay = 2000;
//   let twelvePay = 50000;
//   let totalPay = 0;

//   if (roundJam == 1) {
//     console.log(firstHourPay);
//   } else if (roundJam >= 2 && roundJam <= 5) {
//     totalPay = firstHourPay + (roundJam - 1) * secondHourPay;
//   } else if (roundJam > 5 && roundJam < 12) {
//     totalPay = firstHourPay + 4 * secondHourPay + (roundJam - 5) * thirdHourPay;
//   } else {
//     totalPay =
//       firstHourPay +
//       4 * secondHourPay +
//       (roundJam - 5) * thirdHourPay +
//       twelvePay;
//   }

//   //6 jam = 5000 + 4*3000 + 1

//   return totalPay;
// };

// console.log(tarifParkir(12));

// Jawaban dengan Looping:

const tarifParkirLoop = function (jamParkir) {
  if (jamParkir <= 0) return 0;

  let roundJam = Math.ceil(jamParkir); //membulatkan nilai desimal ke atas: 1.2 -> 2
  let totalPay = 0;

  for (let jam = 1; jam <= roundJam; jam++) {
    if (jam === 1) {
      totalPay += 5000; 
    } else if (jam >= 2 && jam <= 5) {
      totalPay += 3000;
    } else {
      totalPay += 2000;
    }
  }
  // jam|1 = 0 + 5000, jam|2 = 5000 + 3000,...jam|5 = 5000 + 4*3000, jam|6 = 

  if (roundJam >= 12) {
    totalPay += 50000;
  }

  return totalPay;
};

console.log(tarifParkirLoop(5));

// B.

const totalUang = (totalBelanja, uangBayar) => {
  let cashier = ["50000", "20000", "10000", "5000", "1000"];
  let lembar = 0;

  let change = uangBayar - totalBelanja;
  console.log(`Kembalian: ${change}`);

  for (let i = 0; i < cashier.length; i++) {
    let nominal = cashier[i];

    lembar = Math.floor(change / nominal);

    console.log(`${nominal}: ${lembar} lembar`);

    change = change % nominal;
  }

  console.log(`Spare: ${change}`);
};

totalUang(112500, 200000);
