class Product {
  constructor(name, price, discount, category) {
    this.name = name;
    this.price = price;
    this.discount = discount;
    this.category = category;
  }
}

class FoodBeverage extends Product {
  //   name = "";
  //   price = 0;
  //   expirationDate = "";
  //   discount = 0;
  //   netto = 0;

  constructor(name, price, expirationDate, discount, netto) {
    super(name, price, discount);
    this.expirationDate = expirationDate;
    this.netto = netto;
  }

  set discountPrice(discRate) {
    if (discRate < 0 || discRate > 1) return;

    this.price = this.price - this.price * discRate;
  }

  get readDiscountPrice() {
    return this.price;
  }
}

const superMenu = new FoodBeverage("Spicy Ramen", 50000, "5 Jan 2020", 0.2, 12);

console.log(superMenu); //testing only.

superMenu.discountPrice = superMenu.discount; //the value in 'this.discount' is being used for 'discRate' parameter in the setter.
// superMenu.discountPrice = 0.1; // it means the value of 'discRate' == 0.1.
console.log(`The discounted price is ${superMenu.readDiscountPrice}`);

class Fashion extends Product {
  //   name = "";
  //   price = 0;
  //   size = "";
  //   discount = 0;
  //   brand = "";

  constructor(name, price, size, discount, brand) {
    super(name, price, discount);
    this.size = size;
    this.discount = discount;
    this.brand = brand;
  }

  set discountPrice(discRate) {
    if (discRate < 0 || discRate > 1) return;

    this.price = this.price - this.price * discRate;
  }

  get readDiscountPrice() {
    return this.price;
  }
}

const buyFashion = new Fashion("Black Tee", 700000, "XL", 0.2, "Nikey");

console.log(buyFashion);

buyFashion.discountPrice = buyFashion.discount;
console.log(buyFashion.readDiscountPrice);
