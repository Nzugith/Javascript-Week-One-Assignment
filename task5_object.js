// create an Object "person" with properties like "name,age" and "location"
// Access and print the values of specific properties in the object
// Add or update properties in the object using "dot" notation or bracket notation

const person = {
    name: "Mr Taiwo",
    age: 32,
    location: "Lagos"
}

// Access and print the values of specific properties in the object

console.log(person.name)
console.log(person.location)

// Add or update properties in the object using "dot" notation or bracket notation
const persoN = {
    name: "Mr Taiwo",
    age: 32,
    location: "Lagos",
}
//Add "DOT NOTATION"
persoN.hobby = "Dancing";

console.log(persoN)

//Update "DOT NOTATION"
persoN.age = 33;

console.log(persoN)

// Add using bracket nnotation

const persON = {
    name: "Mr Taiwo",
    age: 32,
    location: "Lagos",
}
//Add
persON["gender"] = "Male"

console.log(persON)

//Update
persON["gender"] = "Female"

console.log(persON)
