//PROMISE CHAINING

const carts = ["shirt", "shoe", "pants"];
// const carts = [];

function DeleteItem() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (carts.length === 0) return reject("Cannot delete data.");

      carts.pop();
      return resolve("Delete item success.");
    }, 2000);
  });
}

function GetItem() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (carts.length > 0) return resolve(carts);

      return reject("carts already empoty");
    }, 1000);
  });
}

DeleteItem()
  .then((res) => {
    //function runs '.then' when it returns a resolve parameter.
    console.log(".then DeleteItem");
    console.log(res);

    return GetItem();
  })
  .then((res) => {
    //initiaded by returning GetItem();
    console.log(".then GetItem");
    console.log(res);
  })
  .catch((error) => {
    console.log(".catch");
    console.log(error);
  });
