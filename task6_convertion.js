// Task 6: Convert between data types  10 marks
// Convert a string to a number using the parseInt() or parseFloat() functions.
// Convert a number to a string using the toString() method or string concatenation.
// Convert a string to an array using the split() method.

// Convert a string to a number using the parseInt() or parseFloat() functions.

let value = "1234";

let result = parseInt(value);

console.log(result);
console.log(typeof (result))
console.log(typeof (value))

let values = "12.34";

let results = parseFloat(values);

console.log(results);
console.log(typeof (results))

// Convert a number to a string using the toString() method or string concatenation.

const num = 150;

const str = num.toString();

console.log(str)
console.log(typeof (str))

//Using string concatenation.
const nuM = 1000;

const stR = nuM + "";

console.log(stR)
console.log(typeof (stR))


// Convert a string to an array using the split() method.

const names = "john, emaka, david, marvellous";
const resulTs = names.split(" ");

console.log(resulTs)