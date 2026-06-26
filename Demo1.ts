
// Typesript files cannot be executed on its own on gib=ving the command tsc Demo1.ts a js file gets creared
let message: string= "Hello";
console.log(message);
// message = 200;  // this is not allowed as we have set message as string
// console.log(message);
let age:number=20;
console.log(age);
let isActive: boolean=true;
console.log(isActive);
let numbers : number[]= [1,2,3] ; // defining an array
// storing any data type to a variable, use any dt in ts
let data: any = "Hello"; // any is a data type in TS, can be assigned any data type to this
console.log(data);
data = 200;
console.log(data);
function add(a:number, b:number) :number // : number outside is the return type
{
    return(a+b);
}
// console.log(add(3,"4"));   this will give error , data mismatch
console.log(add(3,4));

// Objects
let user:{name:string,age:number}={name:"Bob",age:30};
console.log(user);
// EXTERNAL PROPRTY ASSIGNMNET IS NOT ALLOWED IN TS  
// user:{location:string}={location="USA"}; 
// console.log(user);

