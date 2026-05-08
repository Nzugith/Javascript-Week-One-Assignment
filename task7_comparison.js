// Task 7: Practice type checking and comparison  10 marks
// Use the typeof operator to check the type of a variable.
// Compare two values using the equality (==) and strict equality (===) operators.
// Understand the difference between truthy and falsy values in JavaScript.

// Use the typeof operator to check the type of a variable.
const animal = "goat, Dog";

const odd = 23;

const isStudent = true

console.log(typeof (animal));
console.log(typeof (odd));
console.log(typeof (isStudent));

// Compare two values using the equality (==) and strict equality (===) operators.

const num = "5";

if num === 5 {
    console.log(true)
}

console.log(5 === "5")
console.log(5 == 5)

// Understand the difference between truthy and falsy values in JavaScript.

const name = ""

if (name) {
    console.log(true);

} else {
    console.log(false)
}