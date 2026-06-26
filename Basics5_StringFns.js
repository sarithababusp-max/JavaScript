// String Functions
let day="Tuesday";
console.log("Lenghth of day:"+day.length);
let subDay = day.slice(0,4); // slice method, starting from 0 excluding 4th index
console.log("subDay: "+subDay);
console.log(day[1]);// will get u, returns char at index 1

// split method - split and stores the result in an array
let splitDay = day.split('e'); // split into 2 arrays from e
console.log("splitDay: "+ splitDay[0]);
console.log("splitDay: "+ splitDay[1]);

// parseInt - to convert string to integer
let date="23";
let nextDate = "27";
let difference = parseInt(nextDate)-parseInt(date); //convert to integer
console.log("difference : "+ difference);

// 
let newQuote = day +" is funday ";
console.log("newQuote: "+ newQuote);
// find the index of the word day from newQuote
let val = newQuote.indexOf("day");
console.log("Index of day in Tuesday is funday: "+ val); // 4 is the first days index
let value = newQuote.indexOf("day", 5);// we give 5 here to search starting from 5
console.log("Index of second recurrance of day in Tuesday is funday: "+value);
// count of day in the string
let count =0;
while(val !== -1)   
    {
        count++;
        val= newQuote.indexOf("day",val+1); // after finding 1st occurance start from next index
    // val will return -1 when it does not find, stop finding "day"
    } 

console.log("Count of 'day' in the string 'Tesday is funday' is : "+ count);
console.log("val: "+ val); 






