// List //array
const arr  = [3,4,5]
const arr2 = [1, true, undefined, "Hello"]
//data type is not restricted in JS
// Spread Operator
const arr3  = [arr,3,5] // [[3,4,5],3,5]
const arr4 = [...arr,3,5] //[3,4,5,3,5]
const arr5 = [...arr, ...arr2] //[3,4,5,1,true,undefined,"Hello"]
console.log(arr5)
arr.push(10) // adds element at the end
console.log(arr)
const popped = arr.pop() // remove elements form the end
console.log(popped)
arr.unshift(100) // add elements at the end
const shifted =  arr.shift() // removes elemetns from the start
console.log(shifted)
console.log(arr)


//array access
console.log(arr[10])
console.log(arr.at(0))
arr[0] = 500 // although variable is const, array are mutable

// Iterate array
for(let i = 0; i<arr.length; i++){
    console.log(i,arr[i])
}
// Iterate with index
for(let index in arr){
    console.log(index,arr[index])
}
//Iterate with value
for(let value of arr){
    console.log(value)
}

// Object/Map/Record
const person = {
    firstName: "Hari",
    age: 30,
    "isAdmin": false,
    hobbies: ["reading","travelling"],
    address: {
        street: "Kathmandu",
        country: "Nepal"
    }
}
console.log(person)
console.log(person.firstName)
console.log(person["firstName"])
person.age = 31 // modify
person.isAdmin = true
console.log(person.hobbies[0])
console.log(person.address.street)
delete person.hobbies //delete key
console.log(person)

// Nullish Check
console.log(person.address.home) // undefined
// console.log(person.address.home.number) //error cannot read property of undefined
console.log(person.address.home?.number) // undefined
console.log(person.address.home?.number?.prefix) // undefined

console.log(person.address?.home?.number ?? 0) // 0
console.log(person.address?.home?.continent ?? "Not Specified") // Not Specified
console.log(person.gender?.type ?? "N/A") // N/A

// Array/Iterable functions
// forEach, map, filter, reduce
arr.forEach(
    (value,index) => {
        console.log(index,value)
    }
)

// callback can take 3 args: value, index, array
arr.forEach(elem => console.log(elem * 2))
// foreach doesnot return anything

const mappedArr = arr.map(value  => value * 3)
console.log(mappedArr)
const mappedArr2 = arr.map((value, index) => {
    return value + index
    }
)
console.log(mappedArr2) // map returns new array/ with same size/length

const names = ["Nirjal","Ankit","Binnol"]
const components = names.map(
    name => `<li>${name}</li>`
)
console.log(components)

const filteredArr =  arr.filter(value => value > 10)
console.log(filteredArr) // filter returns new array with size <= original array

const reducedVal = arr.reduce(
    (accumulator, currentVal) => accumulator + currentVal,
    0 // 2nd args, initial value o accumulator
)
console.log(reducedVal) // reduce returns single aggregated value

// Practice

// const cart = [
//{name: "Miik",category:"grocery", price: 2.5, qty : 2, inStock: true}
//{name: "Shampoo",category: "beauty", price: 1.8 qty: 3, inStock: false},
//{name:  "Egg",category:"grocery",price: 5.0,qty: 1, inStock: true}
//];
// USe filter to keep only in-Stock grocery items.
// Use map to transform each kept items into { name,qty, lineTotal}
// where lineTotal = price * qty.
// Use reduce to compute the grandTotal cost of kept items.

const cart = [
  { name: "Milk", category: "grocery", price: 2.5, qty: 2, inStock: true },
  { name: "Shampoo", category: "beauty", price: 1.8, qty: 3, inStock: false },
  { name: "Egg", category: "grocery", price: 5.0, qty: 1, inStock: true }
];

const inStockGrocery = cart.filter(item => item.inStock && item.category === "grocery");

const lineItems = inStockGrocery.map(item => ({
  name: item.name,
  qty: item.qty,
  lineTotal: item.price * item.qty
}));

const grandTotal = lineItems.reduce((total, item) => total + item.lineTotal, 0);

console.log("In-stock Grocery Items:", inStockGrocery);
console.log("Line Items:", lineItems);
console.log("Grand Total:", grandTotal);