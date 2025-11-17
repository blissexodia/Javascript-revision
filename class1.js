// 1. Variable Types
// const, let, var

const firstname = "Pratik" // const cannot be reassigned/ cannot be changed
//const firstname = "Ram"  // cannot be reassigned
// firstnam = "hari" //cannot be changed

let lastname= "Neupane" // let cannot be reassigned/ can be changed
// let lastname = "jdnfns" // cannot be reassigned
lastname = "sdfsf" // can be changed

var age =25 // var can be reassigned/ can be changed
var age = 20 // can be reassigned
age = 10 // can be changed


//Scope of variable { }


console.log(continent) // Hoisting example

if(true){
    const city = "Kathmandu" //block scope
    let country = "Nepal"    //block scope 
    var continent = "Asia"   //function scope

    console.log(city);
    console.log(country);
    console.log(continent);
}
// console.log(city) //cannot be accessed outside block
// console.log(country) // cannot be accessed outside block
console.log(continent) // can be accessed outside block


// 2. Data Types

const stringType = "This is a string" // String "",'',``
const numberType = 100                // number 1,2,9.1,-3
const booleanType = true              // boolean true, false
const nullType = null                 // null intended empty
let undefinedType                         // undefined // not assiigned value
let biigNumber = 9834507687923n       // bigInt if number is greater than 2^31
let symbolType1 = Symbol("name")      // symbol unique value
let symbolType2 = Symbol("name")      // symbol unique value
// symbolType 1 is not equal to symbolType2


console.log(typeof stringType) // String
console.log(typeof nullType)   // object (empty object)
console.log(typeof undefinedType) //  undefined
console.log(typeof biigNumber)     //bigInt
console.log(symbolType1 == symbolType2) // false

// 3. Operators

// = (equal)
let x1 = 10 // one = , assignment operator
let x2 = 10 == "10" // two = , comparision operator
let x3 = 10 === "10" // three = , strict comparision  operator

console.log(x1) // 10
console.log(x2) // true
console.log(x3) // false


console.log(true == "true") // false
console.log(10.2 === "10.2") //false
console.log(null == undefined) // true
console.log(0 == undefined) //fasle
console.log(0 == null) //false


// Arithmetic/ Mathematical
console.log(5+3)
console.log(5-3)
console.log(5*3)
console.log(5/3)
console.log(5%3)
console.log(2 ** 31)
let num1 = 5
console.log(num1++)
console.log(num1--)

// Assignment
let num2 = 10
num2 += 5  // num2 = num2 +5
console.log(num2)
// any arithmetic operator before = is valid

// Comparision Operator -> returns boolean value
console.log(5 > 3)
console.log(5 < 3)
console.log(5 >= 3)
console.log(5 <= 3)
console.log(5 != 3)
console.log( 5 === "5")
console.log(5 !== "5")


// Logical Operator -> returns boolean value

console.log(true && false) // AND
console.log(true || fasle) // OR
console.log(!true)  // NOT

// Nullish Coalescing OPerator (??)
let stats  
let var2 = stats ?? "N/A"
console.log(var2) // "N/A"

let stats1  = "Ram"
let var3 = stats1 ?? "N/A"
console.log(var3) // Ram


// Ternary Operator
let age1 = 18
let canVote = (age >= 18) ? "Yes, can vote" : "No, can't vote"
console.log(canVote)

// conditional statement




// Switch case

let day = 2
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    default:
        console.log("Other day")
}

// loops
// for loop
for(let i = 0; i < 5; i++){
    console.log("for loop iteration: "+ i);
}

// while loop
let j = 0;
while(j<=5){
    console.log("While loop iteration: " + j );
    j++;
}

// do while loop

do{
    console.log("Runs 1")
}while(false)