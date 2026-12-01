// All number types in JavaScript

// 1. Integer (whole numbers)
let count = 42;
let negative = -100;
let zero = 0;
console.log("Integer:", count, negative, zero);

// 2. Floating point (decimals)
let price = 99.95;
let half = .5;
console.log("Float:", price, half);

// 3. Exponential (e means "times 10 to the power of")
let million = 1e6;      // 1000000
let tiny = 2.5e-3;      // 0.0025
console.log("Exponential:", million, tiny);

// 4. Binary (base 2) - starts with 0b
let binary = 0b1010;    // 10
console.log("Binary:", binary);

// 5. Octal (base 8) - starts with 0o
let octal = 0o77;       // 63
console.log("Octal:", octal);

// 6. Hexadecimal (base 16) - starts with 0x
let hex = 0xFF;         // 255
console.log("Hexadecimal:", hex);

// 7. Numeric separator - underscore makes big numbers readable
let salary = 1_000_000; // 1000000
console.log("Separator:", salary);

// 8. BigInt - very large whole numbers, ends with n
let big = 9007199254740993n;
console.log("BigInt:", big);

// 9. Special number values
console.log("Infinity:", 10 / 0);        // Infinity
console.log("-Infinity:", -10 / 0);      // -Infinity
console.log("NaN:", "abc" * 2);          // NaN (Not a Number)

// 10. Limits
console.log("Max safe integer:", Number.MAX_SAFE_INTEGER);
console.log("Min safe integer:", Number.MIN_SAFE_INTEGER);
console.log("Max value:", Number.MAX_VALUE);
console.log("Min value:", Number.MIN_VALUE); // smallest positive number

// Types
console.log(typeof count);  // number
console.log(typeof price);  // number
console.log(typeof hex);    // number
console.log(typeof NaN);    // number
console.log(typeof big);    // bigint
