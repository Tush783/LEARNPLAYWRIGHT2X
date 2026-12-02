console.log(0 == ""); //true //loose comparison, type coercion occurs ("" becomes 0)
console.log(0 == "0"); //true //loose comparison, type coercion occurs ("0" becomes 0)

console.log("" == "0"); //false //both are strings, so NO type coercion happens
// "" is empty and "0" has one character, so the text is different

// Transitivity broken:
// 0 == ""  is true, and 0 == "0" is true,
// but "" == "0" is false (if A = B and A = C, we expect B = C, but not with ==)
// Tip: use === to avoid these surprises

console.log(0 == false); //true //loose comparison, type coercion occurs (false becomes 0)
console.log("" == false); //true //loose comparison, type coercion occurs ("" becomes 0, false becomes 0)

console.log(null == 0); //false //null is only loosely equal to undefined, not to any other value
console.log(undefined == 0); //false //undefined is only loosely equal to null, not to any other value

console.log(null == false); //false //null is only loosely equal to undefined, not to any other value
console.log(undefined == false); //false //undefined is only loosely equal to null, not to any other value      

console.log(null == undefined); //true //loose comparison, type coercion occurs (null and undefined are considered equal in loose comparison)
console.log(null === undefined); //false //strict comparison, no type coercion (null and undefined are different types)

