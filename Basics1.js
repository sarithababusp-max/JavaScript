console.log("Hello World");
var  a= 4;
console.log(a);
console.log(typeof a);
let b= 22.5;
console.log(b);
console.log(typeof b);
var c = a+b;
console.log(c);
var c = "Saritha"; //redeclaration is possilble using var keyword
console.log(c);
let d = a+b;
console.log(d);
d= "Saritha";  //redeclaration is NOT possilble using let keyword, but it can be reassigned
console.log(d);
console.log(typeof d);
let required = true;
console.log(typeof required);
const pi = 3.14; 
//pi= 22/7;
console.log(pi); // TypeError: Assignment to constant variable. because we cannot reassign a value to a constant variable