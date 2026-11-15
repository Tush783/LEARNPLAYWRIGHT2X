//let is block scoped
let a = 10;

let retrycount = 0;
retrycount = retrycount+1;
retrycount = retrycount+1;
console.log("Retry attempty", retrycount)

//let retryCount = 5; // this is not possible in let 
//redeclaration is not alowed

//let is block scoped
let teststatus = "Pending";

if (teststatus === "pending"){
    let executionTime = 1200;
    console.log("Inside blocks", executionTime); //1200
}

console.log("Outside Blocks", executionTime); //It is not possible
//ReferenceError: executionTime is not defined
//Because executionTime is block scoped in let

//Different type of blocks
//{}
//if() {}
//function name() {}


