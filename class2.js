// function
function greet(name) {
    return "Hello,"+ name
}
let first =  greet("Hari")
console.log(first)


// no restriction  of arguments and return
function greetNormal(){
    console.log("Hello")
}
greetNormal()

const arrowFunc = () => "Hello arrow"
console.log(arrowFunc())

const arrowFunc2 = (firstname) => {
    //function statement
    return "Hello " + firstname
}
console.log(arrowFunc2("Ram"))


const add = (a,b) => a+b
const subtract = (a,b) => {
    a-b
}


// Practice
// make a function with "function" keyword named average1
// that thakes three parameters and returns their average
// make the same function using arrow function named average2 without scope
// make the same function using arrow function named average3 with scope 
// print all 3

function average1(a,b,c){
    return (a+b+c)/3;
}

const average2 = (a,b,c) => (a+b+c)/3;

const average3 = (a,b,c) =>{
return (a+b+c)/3;
} 

console.log(average1(1,2,3));
console.log(average2(4,5,6));
console.log(average3(1,2,3));


// Higher Order Functions // Callbacks

const cb1 = (a,b,operation) => {
    console.log("Starting operation")
    // logics
    return operation(a,b)
}

let num1 = 10;
let num2 = 5;
let sumFunc = (a,b) =>{
    let sum = a+b
    console.log(sum)
    return sum
}
cb1(num1, num2, sumFunc)

const res2 = cb1(20,30, (a,b) => a-b)
console.log(res2)


// Practice
// make a function namesd userStatus that takes 2 parameters
// first parameter is a string username
// second parameter is a callback function that takes username as parameter
// make 2 function to pass in the callback
// first function is named isAdmin that returns true if username is "admin", else false
// second function is named isGuest that reutrns true if username is "guest", else false
// call userStatus with different usernames and both functions and print the results


const userStatus = (username, callback) => callback(username);


const isAdmin = (username) => username === "admin";
const isGuest = (username) => username === "guest";


console.log(userStatus("admin", isAdmin));   
console.log(userStatus("dahal", isAdmin));   

console.log(userStatus("guest", isGuest));   
console.log(userStatus("binnol", isGuest));   


// Practice with anonymos functions
// pass an anonymous function as callback to check if user is "student"

userStatus("student", (username) => {
  console.log(username === "student"); 
});

console.log(
  userStatus("student", (username) => username === "student")
);


// Closures

function outerFunction(outerVariable){
    console.log("Ouoter function logic")
    return function innerFunction(innerVariable){
        console.log("Outer Variable: " + outerVariable)
        console.log("Inner Variable: " + innerVariable)
    }
}

const newFunction = outerFunction("outside") // runs outer function
newFunction("inside") // runs inner fucntion wit outer variable preserved


const counter = (start) => {
    let count = start
    return () => {
        count ++
        return count 
    }
}
const addOne = counter(5)
console.log(addOne())
console.log(addOne())
console.log(addOne())


// Practice
// make a function that takes a parameter name,age
// inside student record make another functoin addMarks that takes a parameter
// (science,math,english)
// addmarks should print the name, age and average marks
// studentRecord should retuurn addMarks function
// call studentRecord wit different names and store the returned function

function studentRecord(name, age){
    return function addMarks(science, math, english){
        const average = (science + math + english) / 3;
        console.log(`Name: ${name}, Age: ${age}, Average Marks: ${average}`);
    }
}

const student1 = studentRecord("Pratik", 20);
student1(80, 90, 100);