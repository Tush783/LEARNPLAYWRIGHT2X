var a = 10;
//var is funtion-scoped

console.log(a); // 10 //global scope

function printHello() {
    console.log("Hello");  
    var a = 20; // this a is different from the a defined outside the function //local scope
    console.log(a); // 20
    
    if(true){
        var a = 30;
        console.log(a);
    }
    console.log("F-->", a); // Var is only function scoped
}
console.log("G-->", a);

printHello(); // calling the function