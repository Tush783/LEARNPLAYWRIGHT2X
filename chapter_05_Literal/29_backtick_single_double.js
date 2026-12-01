// Single quote vs Double quote vs Backtick

let name = "Tushar";

console.log('Hello ${name}');  // Hello ${name}  (single: plain text)
console.log("Hello ${name}");  // Hello ${name}  (double: plain text)
console.log(`Hello ${name}`);  // Hello Tushar   (backtick: inserts the value)

const firstName = "Tushar";
const lastName = "Shetty";
const age = "31";
const phone = "1234567890";

console.log(`Name : ${firstName} ${lastName} age is ${age} and phone number is ${phone}`); // Name : Tushar Shetty age is 31 and phone number is 1234567890
