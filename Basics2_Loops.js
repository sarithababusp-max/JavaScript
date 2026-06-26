//Loops
const flag= false; //Deafult value of boolean is false
if(flag)
    {
        console.log("Condition satisfied, Flag is true!");
    }
else
    {
        console.log("Condition not satisfied, Flag is false!");
    }
 //While loop    :while is Entry controlled loop
let i=0;
console.log("While Loop");
while (i<10)    
{
    i++;    
    console.log(i);
}

// Do While loop : exit controlled loop
i=0;
console.log("Do While");
do 
{
    i++;
    console.log(i);
} 
while ( i<10 );

// For Loop : Entry cOntrolled statement
console.log("For Loop");
for(let i=1; i<=10; i++)
{
  console.log(i);
}
