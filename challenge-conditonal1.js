// total belanja >= 200,000 && isMember -> 5% discount.
// total belanja >= 200,000 && !isMember -> 3% discount.
// total belanja < 200,000 && hasMember || !hasMember -> no discount.

let isMember = true;
const totalShop = 100000;
const minPurchase = 200000;
let strShop = String(totalShop);
let formatShop = strShop.slice(0, -3) + "." + strShop.slice(-3);
let discount = 0;
let totalPay = 0;

if (totalShop >= minPurchase && isMember)
 {
    discount = 0.05;
  let discountShop = totalShop * discount;
  let discountStr = String(discountShop);
  let formatDisc = discountStr.slice(0, -3) + "." + discountStr.slice(-3);

  totalPay = totalShop - discountShop;
  let totalPayStr = String(totalPay);
  let formatPay = totalPayStr.slice(0, -3) + "." + totalPayStr.slice(-3);
  console.log(`Total Belanja : Rp${formatShop}`);
  console.log(`Diskon : 5%`);
  console.log(`Potongan : Rp${formatDisc}`);
  console.log(`Total bayar : Rp${formatPay}`);
} else if (totalShop >= minPurchase && !isMember) {
    discount = 0.03
  let discountShop = totalShop * discount;
  let discountStr = String(discountShop);
  let formatDisc = discountStr.slice(0, -3) + "." + discountStr.slice(-3);

  totalPay = totalShop - discountShop;
  let totalPayStr = String(totalPay);
  let formatPay = totalPayStr.slice(0, -3) + "." + totalPayStr.slice(-3);
  console.log(`Total Belanja : Rp${formatShop}`);
  console.log(`Diskon : 3%`);
  console.log(`Potongan : Rp${formatDisc}`);
  console.log(`Total bayar : Rp${formatPay}`);
} else if (totalShop < minPurchase || (isMember && !isMember)) {
  let discountShop = totalShop * discount;
  let discountStr = String(discountShop);
  let formatDisc = discountStr.slice(0, -3) + "." + discountStr.slice(-3);

  totalPay = totalShop - discountShop;
  let totalPayStr = String(totalPay);
  let formatPay = totalPayStr.slice(0, -3) + "." + totalPayStr.slice(-3);
  console.log(`Total Belanja : Rp${formatShop}\nDiskon : tidak ada.`);

  console.log(`Potongan : Rp${formatDisc}`);
  console.log(`Total bayar : Rp${formatPay}`);
}
