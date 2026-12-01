//Template Literal

let firstname = "Tushar";
let fullname = `Hi ${firstname} Shetty`
console.log(fullname); // Hi Tushar Shetty

//Template literals can also be used for multi-line strings
const env = "staging";
const userId = 12345;
const apiUrl = `https://api.example.com/${env}/users/${userId}`;
console.log(apiUrl); // https://api.example.com/staging/users/12345

//Playwright example: Using template literals for dynamic selectors
const rowIndex = 5;
const columnName = "email";
await page.locator(`[data-row="${rowIndex}"] [data-column="${columnName}"]`).click();

// Another example: Using template literals for logging
const testName = "Login Test";
const status = "Failed";
const duration = 2.3;
console.log(`[${status}] ${testName} completed in ${duration} seconds.`); // [Failed] Login Test completed in 2.3 seconds.