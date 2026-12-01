// undefined -> no value has been given yet (JavaScript sets it)
// null      -> intentionally empty (you set it)

// 1. undefined: declared but not assigned
let middleName;
console.log(middleName); // undefined

// 2. null: you say "there is no value here"
let selectedUser = null;
console.log(selectedUser); // null

// 3. Their types
console.log(typeof middleName);   // undefined
console.log(typeof selectedUser); // object (a known JavaScript bug)

// 4. Comparing them
console.log(null == undefined);  // true  (compares value only)
console.log(null === undefined); // false (compares value and type)
