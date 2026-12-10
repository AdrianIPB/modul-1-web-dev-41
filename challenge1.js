// fetch function: Functions to request call API. promise-based method.

// function method :
// async function getLink() {
//   const response = await fetch("https://jsonplaceholder.typicode.com/posts");
//   if (!response.ok) {
//     throw new Error(`Status ${response.status}`);
//   }

//   const data = await response.json();
//   console.log(data);
// }

// getLink();

// using '.then' promise method :
fetch("https://jsonplaceholder.typicode.com/posts")
  .then((response) => {
    //the 'response' parameter is the content inside the URL or the object.
    if (!response.ok) {
      throw new Error(`Fetch Failed. ${response.status}`); //Goes to .catch
    }
    return response.json(); //converts JSON -> object JS, string to object.
  })
  .then((res) => console.log(res)) //the 'res' parameter inherits the response.json()
  .catch((error) => console.log("fetch error:", error));
