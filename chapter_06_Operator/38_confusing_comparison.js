// == (loose)  -> converts types first, then compares values
// === (strict) -> compares type AND value, no conversion
// Tip: always use === in real code (and in Playwright tests)

// 1. Number vs String
console.log(5 == "5");    // true  ("5" becomes 5)
console.log(5 === "5");   // false (number vs string)

// 2. Number vs Boolean
console.log(1 == true);   // true  (true becomes 1)
console.log(1 === true);  // false (number vs boolean)
console.log(0 == false);  // true  (false becomes 0)
console.log(0 === false); // false

// 3. Empty string and zero
console.log("" == 0);     // true  ("" becomes 0)
console.log("" === 0);    // false
console.log("" == "0");   // false (both strings, no conversion)
console.log("" === "0");  // false

// 4. null and undefined
console.log(null == undefined);   // true  (only equal to each other)
console.log(null === undefined);  // false (different types)
console.log(null == 0);           // false (null only equals undefined)
console.log(undefined == 0);      // false

// 5. NaN is not equal to anything, even itself
console.log(NaN == NaN);    // false
console.log(NaN === NaN);   // false
console.log(Number.isNaN(NaN)); // true (the correct way to check NaN)

// 6. Objects and arrays compare by reference, not by content
console.log([1, 2] == [1, 2]);    // false (two different arrays)
console.log([1, 2] === [1, 2]);   // false
let a = [1, 2];
let b = a;
console.log(a === b);             // true (same array in memory)

// 7. Same value, same type: both give true
console.log("Tushar" == "Tushar");   // true
console.log("Tushar" === "Tushar");  // true
console.log(10 === 10);              // true

// Summary:
// ==  : "are they equal after conversion?"
// === : "are they exactly the same type and value?"
