//number == string
console.log(42 == "42"); //true //loose comparison, type coercion occurs

//number === string
console.log(42 === "42"); //false //strict comparison, no type coercion

console.log (0 == ""); //true //loose comparison, type coercion occurs
console.log (0 === ""); //false //strict comparison, no type coercion

console.log (0 == false); //true //loose comparison, type coercion occurs
console.log (0 === false); //false //strict comparison, no type coercion

console.log (true == "1"); //true //loose comparison, type coercion occurs
console.log (true === "1"); //false //strict comparison, no type coercion  

console.log (true == "2"); //false //loose comparison, type coercion occurs
console.log (true === 2); //false //strict comparison, no type coercion

console.log (null == undefined); //true //loose comparison, type coercion occurs
console.log (null === undefined); //false //strict comparison, no type coercion

console.log (5 != "5"); //false //5 =int , "5" string , both are equal after type coercion
console.log (5 !== "5"); //true //5 =int , "5" string , both are not equal after type coercion

//=== strit checking of type and value
//== loose checking of value only, type is not checked