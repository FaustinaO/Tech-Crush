// Basic Structure of Functions
// function functionName(){
//   code to be executed
// }

// Without Parameters
function greet(){
    console.log("Welcome back, Esther!");
}
greet();

// With Parameters
function farewell(name){
    console.log("See you again" + name);
    return name;
}
console.log(farewell("Esther"));

function add(){
    let a = 5;
    let b = 10;
    console.log(a);
    console.log(b);
    return a + b;
}
console.log(add());

function addition(a,b){
    return a * b;
}
console.log(addition(2,3));
console.log(addition(10,20));

function isAdult(age){
    return age >=18;
}
console.log(isAdult(20));
console.log(isAdult(16));
console.log(isAdult(18));