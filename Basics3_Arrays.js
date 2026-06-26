// Arrays - starts at index 0
// Different ways of declaring an Array 
var marks = Array(6); //Empty array that holds 6 data
var marks= new Array(20,30,35,10,27,100);
var marks= [20,30,35,10,27,100];
console.log(marks);
console.log(marks[2]);
marks[3]= 14;
console.log("Values after changing the value in the Array");
console.log(marks);
console.log("Length of the Array=");
console.log(marks.length);

//Array Methods PUSH and POP

// Push = To change array size, adds an element to the end of the array
marks.push(65);
console.log("Marks after push method");
console.log(marks);
// Pop = To change array size, removes the last element of the array
marks.pop();
console.log("Marks after pop method");
console.log(marks);

marks.unshift(13); // Adds an element in the beginning of the array
console.log("Marks after unshift");
console.log(marks);

marks.shift(); // Removes an element at the beginning of the array
console.log("Marks after shift");
console.log(marks);

console.log(marks.indexOf(100)); // returns index of the given number
console.log(marks.includes(120)); // Checks for a number in the array

//Sliced Array
let submarks = marks.slice(2,5); // from second index to the 5th index excluding 5th index, store in submask array
console.log("Marks array :"+ marks);
console.log("submarks sliced array :"+submarks);

// Sum of Array
let sum = 0;
for(let i=0; i<marks.length; i++) 
{
  console.log(marks[i]);
  sum=sum+marks[i];
}
console.log ("Sum of elements in the array =" +sum);

//Reduce  Method in JS
// Reduce method for SUM
let total= marks.reduce((sum,m)=>sum+m,0); // sum where value is stored, m is the elements in mark array, 0 is the initial value of sum
console.log("Total:" + total);

// Reduce method to find average
let average = marks.reduce((avg,m)=>avg+m/marks.length,0); //marks is the array name 
console.log("Average =" + average);

// Take only even numbers and store in another array
let evenscores =[];
var scores= [12,13,14,16];
for(let i=0; i<scores.length; i++)
{
    if(scores[i] % 2 ==0)
    {
        evenscores.push(scores[i]);
    }
}
console.log("Evenscores Array: " +evenscores);

// Filter method in Arrays - the above using method in JS
let newFilterEvenScores = scores.filter(s=>s%2==0);
console.log("newFilterEvenScores :"+ newFilterEvenScores) ;

// Map 
let mappedArray = newFilterEvenScores.map(s=>s*3); //multiply by 3 and map to another array
console.log(mappedArray);

let totalVal = mappedArray.reduce((sum,val)=>sum+val,0);
console.log(totalVal);

// Filter Map and reduce methods in a single step
var scores1=[12,13,14,16];
let sumVal= scores1.filter(s=>s%2==0).map(s=>s*3).reduce((sum,val)=>sum+val,0);
console.log("sumVal: "+ sumVal);

// String Array Functions - considers ASCII Codes
let fruits=["banana","mango","gauva","apple"];
console.log(fruits.sort()); 
console.log(fruits.reverse());

var score = [12,3,19,16,14];
console.log(score.sort()); // sorts based on initial value, will not give desired result for numberic array
// To sort numeric values
console.log(score.sort((a,b)=>a-b));
console.log(score.sort((a,b)=>b-a)); // Reverse

