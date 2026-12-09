// A supermarket that contains various category: food & beverage, fashion, electronic.
// 1. tell every property that is available.
// 2. create a class out of it.

class FoodBeverage {
  name = "";
  price = 0;
  expirationDate = "";
  discount = 0;
  netto = 0;

  constructor(name, firstPrice, expirationDate, discount, netto) {
    this.name = name; 
    this.price = firstPrice;
    this.expirationDate = expirationDate;
    this.discount = discount;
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

class Fashion {
  name = "";
  price = 0;
  size = "";
  discount = 0;
  brand = "";

  constructor(name, firstPrice, size, discount, brand) {
    this.name = name;
    this.price = firstPrice;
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


// INHERITANCE

class Product{
  constructor(initName, currentPrice, discountVal, category){
    this.name = initName;
    this.price = currentPrice;
    this.discount = discountVal;
    this.category = category;
  }
}

class Electronic extends Product{
  constructor(initName, currentPrice, discountVal, category, stock, initSize){
    super(initName, currentPrice, discountVal, category);
    this.stock = stock;
    this.size = initSize;
  }
}

const electBuy = new Electronic ("Lighter", 10000, 0.05, "Lamp", 20, "XL");

console.log(electBuy);
