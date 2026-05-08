// Task 10: Practice console logging and debugging  10 marks
// Use console.log() to print values and debug your code.
// ()Utilize console.warn and console.error() to display warnings and error messages.

const statu = "Male"
const age = 29

console.log(statu)
console.log(age)

//()Utilize console.warn to display warning message

const attendence = 60

if (attendence < 74) {
    console.log("Warning: Attendence is below the require percentage")
}

// ()Utilizing console.error to display error message

const password = ""
if (password === "") {
    console.log("Error: Password field can not be empty")
}