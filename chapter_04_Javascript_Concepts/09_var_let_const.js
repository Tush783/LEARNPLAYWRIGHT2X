var v  = 10; // re-declaration is allowed with var
let l = 30; // re-declaration is not allowed with let
const c = 3.14; //  re-declaration is not allowed with const 

var browser = "Chrome";
var browser = "Firefox"; // re-declaration is allowed with var
browser = "Edge"; // re-assignment is allowed with var

//for funtions
var testCases = ["login","logout","signup"];

for (var i = 0; i < testCases.length; i++) {
    console.log("Running test case: " ,testCases[i]);
}

console.log("Value of i after the loop: ", i); // i is accessible here because var is function-scoped

console.log("--------------------------------------------------");

console.log("Hi");
console.log("Hi");
console.log("Hi");

function sayHi() {
    console.log("Hi"); //reusable code block
}

sayHi(); // calling the function
sayHi(); // calling the function