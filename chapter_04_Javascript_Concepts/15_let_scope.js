let a = 10;
//Gloabal Scope

console.log(a); // 10 //global scope
//Defination of the function
function printHello() {
    console.log("Hello");  
    let a = 20; //local scope
    console.log(a); // 20
    
    if(true){
        let a = 30;
        console.log(a);//30
    }
    console.log("F-->", a);//20
}
console.log("G-->", a);

printHello(); // calling the function