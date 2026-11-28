var a = 10;
var a = 40;
//var is function-scoped

console.log(a); // 10 //global scope

function printHello() {
    console.log("Hello");  
    var a = 20; // this a is different from the a defined outside the function //local scope
    console.log(a); // 20
    if(true){
        var a = 30;
        console.log(a);
    }
    console.log(a); //leaked outside the if block
}

printHello(); // calling the function