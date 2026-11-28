const BASE_URL = "www.google.com";
//BASE_URL = "www.google.com/ai"; // reassignment is not possible
//TypeError: Assignment to constant variable.

//const BASE_URL = "www.google.com/bt"; //redeclaration is also not possible
//SyntaxError: Identifier 'BASE_URL' has already been declared

let name ="pending";
name = "done"; /// reassignment is possible
{
    let name = "Dutta"; //allowed since let is block scoped
}

function say() {
    let name = "Dutta"; ///allowed since let is block scoped
}

say();
say();