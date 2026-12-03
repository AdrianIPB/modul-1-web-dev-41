// Methods: built-in codes.

/* String Methods. */

// Slice:
// .slice(startIndex, endIndex)

const desc = "Lorem ipsum dolor amet"; //H[0], e[1], ...
console.log("slice from index 0 to 5:",desc.slice(0, 5));
//output: Hello 'space doesn't count.' slice index num 0 to num 5 of letters.
console.log("slice from index 8 to 3:",desc.slice(8, 3));
// output: blank. startIndex < endIndex

// Substring:
// .substring(startIndex, endIndex)

const title = "Belajar Pemograman";
console.log("Substring from index 0 to 5:",title.substring(0, 5));
//output: belaj. slice index num 0 to num 4 of letters. n1, n2-1.
console.log("Substring from index 5 to 0:",title.substring(5, 0));
//output: belaj. Reverses the index.
console.log("Substring from index 10 to 4:",title.substring(10, 4));

// Replace
// .replace(findtext, newText)
const desc2 = "Eat Rice and Shrimp";
console.log("Replace 1 word:", desc2.replace("Rice", "Coca"));
//output: replaces the string. CASE SENSITIVE.
const desc3 = "Eat Rice and Rice";
console.log("Replace 1 out of two same words:", desc3.replace("Rice", "Coca"));
//output: prioritises the first string to be replaced.

// Upper Case and Lower Case:
// .toUpperCase : Capital letters
// .toLowerCase : Small leters
const case1 = "makanan";
const case2 = "MAlesyns";
console.log("Using upper case:",case1.toUpperCase());
console.log("Using lower case:",case2.toLowerCase());

// Index:
// .indexOf -> find index in a string
// .lastIndexOf -> find the last index in a string
//CASE SENSITIVE.
const words = "Purwadhika Technology alace.";
console.log("Result of using indextOf:",words.indexOf("a"));
console.log("Result of using lastIndexOf:",words.lastIndexOf("a"));

// Search:
// .search(find text): can only output one index.
const searchText = "Farmers Delight Purwadhika";
console.log("search for one word results:",searchText.search("Delight") + ".","It outputs an index number of the first letter of the search.");
//output: index num-8, counts the search index from F[0]. CASE SENSITIVE

// Text Length.
// .length == length of a string. Can only be used on string variables.

// Split:

const texter = "Living Worldless";
const splitText = texter.split();
console.log(splitText);
