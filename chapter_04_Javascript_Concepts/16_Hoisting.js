//JS Engine
//Line By Line, JIT Compilation
console.log(greeting); //undefined
var greeting = "Hello";
console.log(greeting); //Hello

//Behind the scenes:

//var greeting; <-- hoisted with undefined
//console.log(greeting); <-- undefined
//var greeting = "Hello"; <-- assignment stays in place
//console.log(greeting); //Hello