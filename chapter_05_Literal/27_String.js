// Strings: single quotes and double quotes work the same way

// 1. Single quotes
let firstName = 'Tushar';
console.log(firstName); // Tushar

// 2. Double quotes
let city = "Bangalore";
console.log(city); // Bangalore

// 3. Double quotes inside single quotes
let message = 'He said "Hello" to me';
console.log(message); // He said "Hello" to me

// 4. Single quote inside double quotes
let note = "It's a good day";
console.log(note); // It's a good day

// 5. Same quote inside: escape it with a backslash \
let escapedSingle = 'It\'s a good day';
let escapedDouble = "He said \"Hello\" to me";
console.log(escapedSingle); // It's a good day
console.log(escapedDouble); // He said "Hello" to me

// 6. Playwright example: CSS selector with quotes inside quotes
let loginButton = 'button[data-testid="login"]';
console.log(loginButton); // button[data-testid="login"]

// 7. Both quote styles have the same type: string
console.log(typeof firstName); // string (single quotes)
console.log(typeof city);      // string (double quotes)

//8. Character is also a string of length 1
let char = 'A';
console.log(typeof char); // string
console.log(char.length); // 1

// 9. String concatenation
let greeting = 'Hello, ' + firstName + '!';
console.log(greeting); // Hello, Tushar!

// 10. Template literals (backticks) for multi-line strings and interpolation
let multiLine = `This is a 
multi-line string.`;
console.log(multiLine);

let interpolated = `Hello, ${firstName}! Welcome to ${city}.`;
console.log(interpolated); // Hello, Tushar! Welcome to Bangalore.
