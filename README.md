# LEARNPLAYWRIGHT2X

A step-by-step path from JavaScript fundamentals to test automation with Playwright.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)

---

## Overview

Good automation starts with a solid grasp of the language behind it. This repository covers JavaScript one concept at a time, with each idea in a small, runnable file, before moving on to Playwright.

Each file covers one idea and runs on its own with Node.js. No setup beyond Node is needed.

---

## Learning Path

```mermaid
flowchart LR
    A[JS Basics] --> B[JS Concepts] --> C[Identifiers & Literals] --> D[Core JavaScript] --> E[Playwright] --> F[Framework Design]
```

---

## Curriculum

| # | Chapter | Topics | Status |
|:---:|---|---|:---:|
| 01 | [Basics](chapter_01_Basics/) | Console output, variables, loops, functions, environment check, hot code | ✅ Complete |
| 02 | [JavaScript Concepts](chapter_02_Javascript_Concepts/) | Declaring and reassigning variables | 🟡 In progress |
| 03 | [Identifiers & Literals](chapter_03_Identifier_Literals/) | Identifier rules, reserved words, naming cases, comments | 🟡 In progress |
| 04 | [JavaScript Concepts: Variables & Functions](chapter_04_Javascript_Concepts/) | `var`, `let`, `const`, scope, hoisting, TDZ, functions | 🟡 In progress |
| 05 | [Literals](chapter_05_Literal/) | `null`, `undefined`, number literals, strings, template literals | 🟡 In progress |
| 06 | [Operators](chapter_06_Operator/) | Arithmetic, comparison, `==` vs `===`, logical, string, compound operators | 🟡 In progress |
| 07 | Data Types | Primitive types, `typeof`, type conversion | ⏳ Planned |
| 08 | Control Flow | `if` / `else`, `switch`, loops | ⏳ Planned |
| 09 | Functions & Scope (advanced) | Arrow functions, closures, hoisting | ⏳ Planned |
| 10 | Objects & Arrays | Destructuring, spread, array methods | ⏳ Planned |
| 11 | Asynchronous JavaScript | Promises, `async` / `await` | ⏳ Planned |
| 12 | Playwright Fundamentals | Locators, actions, assertions | ⏳ Planned |
| 13 | Framework Design | Page Object Model, fixtures, reporting, CI/CD | ⏳ Planned |

---

## Concepts Explained

Plain-language explanations of what each lesson teaches. Every concept links to the file where you can run it.

### Chapter 01: Basics

| Concept | Explanation | Example | Lesson |
|---|---|---|---|
| `console.log` | Prints a value to the terminal. It is the main way to see what your code is doing. | `console.log("Hello");` | [01](chapter_01_Basics/01_Basics.js) |
| Variable | A named box that stores a value so you can use it again later. | `let x = 10;` | [01](chapter_01_Basics/01_Basics.js) |
| `for` loop | Repeats a block of code a set number of times. | `for (let i = 0; i < 10; i++) { ... }` | [02](chapter_01_Basics/02_JS.js) |
| Function | A reusable block of code. Define it once and call it as many times as you need. | `function print() { ... }` | [02](chapter_01_Basics/02_JS.js) |
| Shadowing | A variable declared inside a block can share its name with an outer one. The inner one is a separate variable and does not change the outer one. | `let a = 10;` then `let a = 0` inside a loop | [02](chapter_01_Basics/02_JS.js) |
| `process` object | Node.js gives you information about the machine it runs on: operating system, CPU type and Node version. | `process.platform` | [03](chapter_01_Basics/03_JS_Verify_Setup.js) |
| Hot code | Code that runs many times. The JavaScript engine notices it and optimizes it so it runs faster. | `add()` called 1000 times in a loop | [04](chapter_01_Basics/04_HotCode.js) |

### Chapter 02: JavaScript Concepts

| Concept | Explanation | Example | Lesson |
|---|---|---|---|
| Re-assignment | A variable can be given a new value after it is created. The old value is replaced. | `var v = 10;` then `v = 20;` | [05](chapter_02_Javascript_Concepts/05_JS_Basics.js) |

### Chapter 03: Identifiers & Literals

| Concept | Explanation | Example | Lesson |
|---|---|---|---|
| Identifier | The name you give to a variable, function or class. | In `var age = 25;`, `age` is the identifier. | [06](chapter_03_Identifier_Literals/06_Identifier_Rules.js) |
| Naming rules | A name must start with a letter, `$` or `_`. After that it can also contain digits. No spaces or symbols like `-` or `@`. | `$price`, `_count`, `user123` | [Rules](chapter_03_Identifier_Literals/Identifier_Rules_Examples.js) |
| Case sensitivity | Uppercase and lowercase letters are different. `amit` and `Amit` are two separate variables. | `var amit = 60; var Amit = 70;` | [Rules](chapter_03_Identifier_Literals/Identifier_Rules_Examples.js) |
| Reserved keywords | Words JavaScript already uses, such as `if`, `for` and `class`. You cannot use them as names. | `var if = 1;` is an error | [Rules](chapter_03_Identifier_Literals/Identifier_Rules_Examples.js) |
| camelCase | First word lowercase, each next word starts with a capital. Used for variables and functions. | `firstName` | [07](chapter_03_Identifier_Literals/07_Identifier_Part2.js) |
| PascalCase | Every word starts with a capital. Used for classes and Page Objects. | `LoginPage` | [07](chapter_03_Identifier_Literals/07_Identifier_Part2.js) |
| snake_case | Lowercase words joined with `_`. Rare in JavaScript. | `first_name` | [07](chapter_03_Identifier_Literals/07_Identifier_Part2.js) |
| UPPER_SNAKE_CASE | Capital letters joined with `_`. Used for constants that never change. | `BASE_URL` | [07](chapter_03_Identifier_Literals/07_Identifier_Part2.js) |
| kebab-case | Lowercase words joined with `-`. Cannot be a JavaScript name, but is used for file names, CSS and URLs. | `login-page.spec.js` | [07](chapter_03_Identifier_Literals/07_Identifier_Part2.js) |
| Comments | Notes in your code that JavaScript ignores. `//` is for one line and `/* ... */` is for many lines. | `// this is ignored` | [08](chapter_03_Identifier_Literals/08_Comments.js) |
| JSDoc | A special comment that describes a function, its inputs and its output. | `/** @param {number} a */` | [08](chapter_03_Identifier_Literals/08_Comments.js) |

### Chapter 04: Variables & Functions

| Concept | Explanation | Example | Lesson |
|---|---|---|---|
| `var` | The old way to declare a variable. It can be re-declared and re-assigned. | `var browser = "Chrome";` | [09](chapter_04_Javascript_Concepts/09_var_let_const.js) |
| `let` | The modern way to declare a variable. It can be re-assigned but not re-declared. | `let retrycount = 0;` | [09](chapter_04_Javascript_Concepts/09_var_let_const.js) |
| `const` | Declares a value that cannot be changed or re-declared. | `const c = 3.14;` | [09](chapter_04_Javascript_Concepts/09_var_let_const.js) |
| Re-declaration | Declaring the same variable name twice. `var` allows it. `let` and `const` give an error. | `var a = 1; var a = 2;` works | [09](chapter_04_Javascript_Concepts/09_var_let_const.js) |
| Function scope (`var`) | A `var` is visible in the whole function, even outside an `if` or `for` block. Only a function creates a new scope. | `var a = 30` set inside an `if` block "leaks" out: `a` still prints `30` after the block | [11](chapter_04_Javascript_Concepts/11_var_explained.js) |
| Block scope (`let`) | A `let` only exists inside the `{ }` block where it is declared. Outside it, the variable is not defined. | `let executionTime` inside an `if` is unavailable outside it | [12](chapter_04_Javascript_Concepts/12_let_people_love.js) |
| `ReferenceError` | The error you get when you use a variable that does not exist in the current scope. | `executionTime is not defined` | [12](chapter_04_Javascript_Concepts/12_let_people_love.js) |
| Function | Wrap code in a function so you can reuse it instead of copying it. Define it once with `function`, then call it with `()` as many times as you like. | `function greet() { ... }` then `greet();` | [10](chapter_04_Javascript_Concepts/10_functions.js) |
| `const` rules | A `const` cannot be given a new value (`TypeError`) or declared again (`SyntaxError`). Use it for values that never change. | `const BASE_URL = "www.google.com";` | [13](chapter_04_Javascript_Concepts/13_const_explanied.js) |
| `var` vs `let` scope | Same code, different result. With `var`, a change inside an `if` block overwrites the function's variable (prints `30`). With `let`, the block has its own variable and the outer one stays `20`. | `var` prints `F--> 30`, `let` prints `F--> 20` | [14](chapter_04_Javascript_Concepts/14_var_functionscope.js), [15](chapter_04_Javascript_Concepts/15_let_scope.js) |
| Hoisting | JavaScript registers `var` declarations before running the code. So you can read a `var` before its line, but it holds `undefined` until the assignment runs. Behind the scenes, `var greeting;` is hoisted, while `greeting = "Hello"` stays on its original line. | `console.log(greeting);` before `var greeting = "Hello";` prints `undefined` | [16](chapter_04_Javascript_Concepts/16_Hoisting.js) |
| Hoisting in a function | The same happens inside a function. The `var` is hoisted to the top of that function. | `status_code` prints `undefined` first, then `Active` after the assignment | [17](chapter_04_Javascript_Concepts/17_Hoisting_fn.js) |
| `let` hoisting and TDZ | `let` is hoisted but cannot be used before its declaration line. That gap is the Temporal Dead Zone (TDZ), and reading the variable there throws a `ReferenceError`. | `console.log(score);` before `let score = 100;` is an error | [18](chapter_04_Javascript_Concepts/18_let_hoisting.js) |
| TDZ in a block | A `let` inside a block has its own TDZ, even if an outer variable has the same name. | Inner `x` prints `block`, outer `x` stays `global` | [19](chapter_04_Javascript_Concepts/19_let_hoisting_block.js) |
| `const` and TDZ | `const` follows the same TDZ rule as `let`. | `console.log(c);` before `const c = "Pramod";` is an error | [20](chapter_04_Javascript_Concepts/20_let_const.js), [21](chapter_04_Javascript_Concepts/21_Jr_QA.js) |

> [!TIP]
> Quick rule: use `const` by default, `let` when the value must change, and avoid `var` in new code.

### Chapter 05: Literals

| Concept | Explanation | Example | Lesson |
|---|---|---|---|
| Literal | A fixed value written directly in the code. | `"Alice"`, `3.14`, `true`, `null` | [22](chapter_05_Literal/22_Literal.js) |
| `undefined` | No value has been given yet. JavaScript sets it. | `let middleName;` | [23](chapter_05_Literal/23_null_undefined.js) |
| `null` | Intentionally empty. You set it. Its `typeof` is `"object"`, a known JavaScript bug. | `let selectedUser = null;` | [23](chapter_05_Literal/23_null_undefined.js), [24](chapter_05_Literal/24_null.js) |
| Number literals | Numbers can be written as integers, decimals, exponents, binary, octal or hexadecimal. Very large whole numbers use `BigInt`. | `42`, `1e6`, `0b1010`, `0o77`, `0xFF`, `10n` | [25](chapter_05_Literal/25_Literal_All.js), [26](chapter_05_Literal/26_literal_number_all.js) |
| String quotes | Single and double quotes work the same way. Use one kind inside the other, or escape it with a backslash. | `'He said "Hello"'` | [27](chapter_05_Literal/27_String.js) |
| Template literal | A string in backticks that inserts values with `${ }` and can span several lines. | `` `Hi ${firstname}` `` | [28](chapter_05_Literal/28_Template_Literal.js) |
| Backtick vs quotes | Only backticks replace `${name}` with its value. Quotes print it as plain text. | `` `Hello ${name}` `` prints `Hello Tushar` | [29](chapter_05_Literal/29_backtick_single_double.js) |

### Chapter 06: Operators

| Concept | Explanation | Example | Lesson |
|---|---|---|---|
| Assignment (`=`) | Stores a value in a variable. Assigning again replaces the old value. | `x = 20;` | [30](chapter_06_Operator/30_Operator.js) |
| Arithmetic | Maths on numbers: `+` `-` `*` `/` `%`. | `10 + 20` gives `30` | [31](chapter_06_Operator/31_Arithmetic_Op.js) |
| Modulus (`%`) | Gives the remainder after division. `n % 2 == 0` means `n` is even. | `29 % 2` gives `1` | [32](chapter_06_Operator/32_Modulus_Op.js) |
| Exponent (`**`) | Raises a number to a power. | `2 ** 3` gives `8` | [33](chapter_06_Operator/33_Expo_Op.js) |
| Compound assignment | A shortcut that changes a variable using its own value. | `x += 10` means `x = x + 10` | [34](chapter_06_Operator/34_IQ.js) |
| Comparison | Compares two values and gives `true` or `false`: `>` `<` `>=` `<=` `==` `===` `!=` `!==`. | `10 >= 10` is `true` | [35](chapter_06_Operator/35_Comparision_Op.js) |
| Loose (`==`) vs strict (`===`) | `==` converts types before comparing. `===` checks the type and the value, with no conversion. Prefer `===`. | `42 == "42"` is `true`, `42 === "42"` is `false` | [36](chapter_06_Operator/36_Comparision_Strict_Loose.js) |
| Confusing `==` results | `null` is loosely equal only to `undefined`. Two strings are compared as text, so `"" == "0"` is `false` even though `0 == ""` and `0 == "0"` are both `true`. | `null == 0` is `false` | [37](chapter_06_Operator/37_IQ_Loose_Strict.js), [38](chapter_06_Operator/38_confusing_comparison.js) |
| Logical | `&&` is AND, `||` is OR and `!` is NOT. | `true && false` is `false` | [39](chapter_06_Operator/39_Logical_Op.js) |
| String concatenation | `+` and `+=` join strings together. | `s += " Tushar"` | [40](chapter_06_Operator/40_String_Con_Op.js) |
| `null` in comparisons | With `>` and `>=`, `null` becomes `0`. So `null >= 0` is `true` but `null > 0` is `false`. | `null >= 0` | [44](chapter_06_Operator/44_Null_Op.js) |

<details>
<summary><b>View all lesson files</b></summary>

<br>

```text
LEARNPLAYWRIGHT2X/
├── chapter_01_Basics/
│   ├── 01_Basics.js                          # console.log and the first variable
│   ├── 02_JS.js                              # Loops, functions and block scope
│   ├── 03_JS_Verify_Setup.js                 # Checks platform, architecture and Node version
│   └── 04_HotCode.js                         # Hot code and engine optimization
│
├── chapter_02_Javascript_Concepts/
│   └── 05_JS_Basics.js                       # Declaring and reassigning variables
│
├── chapter_03_Identifier_Literals/
│   ├── 06_Identifier_Rules.js                # Valid identifier examples
│   ├── 07_Identifier_Part2.js                # Naming cases
│   ├── 08_Comments.js                        # Types of comments
│   ├── Identifier_Rules_Examples.js          # All identifier rules with a quiz
│   ├── VS_Code_keyboard_shortcut_window.md   # VS Code shortcuts for Windows
│   └── VS_Code_keyboard_shortcut_mac.md      # VS Code shortcuts for macOS
│
├── chapter_04_Javascript_Concepts/
│   ├── 09_var_let_const.js                   # var vs let vs const, re-declaration, first function
│   ├── 10_functions.js                       # Defining and calling a function
│   ├── 11_var_explained.js                   # var is function-scoped
│   ├── 12_let_people_love.js                 # let is block-scoped
│   ├── 13_const_explanied.js                 # const cannot be re-assigned or re-declared
│   ├── 14_var_functionscope.js               # var scope across function and block
│   ├── 15_let_scope.js                       # let scope across function and block
│   ├── 16_Hoisting.js                        # Hoisting of var
│   ├── 17_Hoisting_fn.js                     # Hoisting inside a function
│   ├── 18_let_hoisting.js                    # let hoisting and the TDZ
│   ├── 19_let_hoisting_block.js              # TDZ inside a block
│   ├── 20_let_const.js                       # const and the TDZ
│   └── 21_Jr_QA.js                           # TDZ practice with a const URL
│
├── chapter_05_Literal/
│   ├── 22_Literal.js                         # Types of literals
│   ├── 23_null_undefined.js                  # null vs undefined
│   ├── 24_null.js                            # typeof with null, undefined and strings
│   ├── 25_Literal_All.js                     # Number literal practice
│   ├── 26_literal_number_all.js              # All number types
│   ├── 27_String.js                          # Single and double quotes
│   ├── 28_Template_Literal.js                # Template literals
│   ├── 29_backtick_single_double.js          # Backtick vs quotes
│
├── chapter_06_Operator/
│   ├── 30_Operator.js                        # Assignment operator
│   ├── 31_Arithmetic_Op.js                   # Arithmetic operators
│   ├── 32_Modulus_Op.js                      # Modulus operator
│   ├── 33_Expo_Op.js                         # Exponent operator
│   ├── 34_IQ.js                              # Compound operators
│   ├── 35_Comparision_Op.js                  # Comparison operators
│   ├── 36_Comparision_Strict_Loose.js        # Loose vs strict comparison
│   ├── 37_IQ_Loose_Strict.js                 # Confusing loose comparisons
│   ├── 38_confusing_comparison.js            # == vs === cases
│   ├── 39_Logical_Op.js                      # Logical operators
│   ├── 40_String_Con_Op.js                   # String concatenation
│   ├── 41_Ternary.js                         # Ternary operator (empty for now)
│   ├── 42_Type_Op.js                         # Type operators (empty for now)
│   ├── 43_Incre_Decre_Op.js                  # Increment / decrement (empty for now)
│   └── 44_Null_Op.js                         # null in comparisons
│
└── README.md
```

</details>

---

## Getting Started

**Prerequisites:** [Node.js](https://nodejs.org/) 18 or later, [VS Code](https://code.visualstudio.com/) and [Git](https://git-scm.com/).

```bash
# 1. Clone the repository
git clone https://github.com/Tush783/LEARNPLAYWRIGHT2X.git
cd LEARNPLAYWRIGHT2X

# 2. Verify your setup
node chapter_01_Basics/03_JS_Verify_Setup.js

# 3. Run any lesson
node chapter_03_Identifier_Literals/07_Identifier_Part2.js
```

> [!NOTE]
> Most examples that would throw an error are commented out on purpose, so each file still runs. Remove the `//` in front of one to see the error. Some files stop with a `ReferenceError`: `12_let_people_love.js` (block scope) and files 18, 20 and 21 (TDZ) do so on purpose. `28_Template_Literal.js` stops at its Playwright line, because `page` only exists inside a Playwright test.

---

## Conventions

| Element | Convention | Example |
|---|---|---|
| Chapter folders | `chapter_NN_Topic_Name` | `chapter_03_Identifier_Literals` |
| Lesson files | Numbered in reading order | `08_Comments.js` |
| Variables & functions | camelCase | `loginButton` |
| Classes / Page Objects | PascalCase | `LoginPage` |
| Constants | UPPER_SNAKE_CASE | `BASE_URL` |

---

## References

- VS Code shortcuts: [Windows](chapter_03_Identifier_Literals/VS_Code_keyboard_shortcut_window.md) · [macOS](chapter_03_Identifier_Literals/VS_Code_keyboard_shortcut_mac.md)
- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [Playwright Documentation](https://playwright.dev/docs/intro)

---

## Author

**Tushar R Shetty** · QA Engineer moving from manual testing into test automation · [GitHub](https://github.com/Tush783)
