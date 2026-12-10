// async function GetPosts() {
//   try {
//     const res = await fetch("https://jsonplaceholder.typicode.com/posts");

//     if (!res.ok) throw new Error("fetch failed");

//     const data = await res.json();

//     console.log(data);
//   } catch (error) {
//     console.log(error);
//   }
// }

// GetPosts();

/* Use await from '.then' */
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

      return reject("carts already empty");
    }, 1000);
  });
}

async function Main() {
  try {
    //A combined '.then' which can declare multiple returned functions in one bracket.
    const res = await DeleteItem();
    console.log(res);
    const get = await GetItem();
    console.log(get);
    const res1 = await DeleteItem();
    console.log(res1);
    const get2 = await GetItem();
    console.log(get2);
    const res2 = await DeleteItem();
    console.log(res2);

    const get3 = await GetItem(); //goes to 'catch' because the array.length has reached 0.
    console.log(get3);
  } catch (error) {
    console.log(">>>");

    console.log(error);
  }
}

Main(); //Declaration function.
