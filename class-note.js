// CLASS: a template to encapsulate and create an object.

class User {
  constructor(username, email) {
    //constructor to initiate properties
    this.username = username;
    this.email = email; //'this.' means creating a property of the value.
  }

  greeting() {
    console.log("Hello User");
  }
}

const user1 = new User("Saps", "Saps@email.com");
console.log(user1);

class UserCreation {
  username = "";
  email = "";
  address = "";
  constructor(username, email) {
    //constructor to initiate properties
    this.username = username;
    this.email = email; //'this.' means creating a property of the value using the provided parameter.
  }

  addAddress(newAddress) {
    this.address = newAddress;
  }

  greeting() {
    console.log("Hello User");
  }
}

const user2 = new UserCreation("Adrian", "adrian@gmail.com");
console.log(user2); //the address key is empty.
user2.addAddress("BSD City"); //adding the address property.
console.log(user2);
console.log(user2.greeting());

// ENCAPSULATION : properties that cannot be messed outside of the class.

class BankAccount {
  fullname = "";
  // balance = 0; //unprivated or unprotected properties can be tampered and edited
  #balance = 0;
  constructor(fullname, initBalance) {
    this.fullname = fullname;
    this.#balance = initBalance; //has to use the same name as the parameter.
    Object.freeze(this); //used to freeze privated proprties out of any changes.
  }

  set updateBalance(newBalance) {
    //set a new value.
    if (newBalance <= 0) {
      return;
    } else {
      this.#balance += newBalance;
    }
  }
  get readBalance() {
    //used to read the value for the output.
    return this.#balance;
  }

  get readAccount() {
    return [this.fullname, this.#balance];
  }
}

const banker1 = new BankAccount("Mando", 0); //fullname and balance can be registered, but balance won't be called in the output due to being privated.
// The balance can be overwritten with the set function.

// const banker1 = new BankAccount();

banker1.updateBalance = 500000; // uses the set function to update the balance. newBalance == 500000.

banker1.balance = -99999; //can be editted IF there's no privated property.

console.log(banker1.readBalance); //readBalance function acts as a reader to get the value for the output.
// Only reads whatever is returned.

console.log(banker1); //due to the balance is private, it cannot read the output as fullname and balance.

console.log(banker1.readAccount);
