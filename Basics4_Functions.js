// Older way of declaring a function
function add(a,b)
{
    return a+b;
} // until here it is function declaration
let sum= add(2,3); // this is calling a function, and storing the value in a variable
console.log("Sum = "+sum);

// Newer way of wrting fn
// Anonymous method- they do not have name

let sumOfIntegers = function(c,d) // function is stored in the variable sumOfIntegers and that variable becomes the function 
{
    return c+d;
}
console.log("sumOfIntegers:" + sumOfIntegers(2,3));

// Arrow function : anonymous
let sumOfNumbers = (c,d) => c+d; //rhs tells what the function is supposed to do
console.log(sumOfNumbers(2,3));


