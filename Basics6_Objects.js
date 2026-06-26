// Objects - Collection of properties
let person =
{
firstname:'Tim',
lastname:'Joe',
age:24, 
fullName:function()
{
console.log(this.firstname + this.lastname);
}
}
console.log(person.fullName());
console.log ("FirstName: "+ person.firstname);
console.log("LastName: "+person.lastname);
console.log(person['lastname']);

// making changes to firstane
person.firstname ='tim Dame';
console.log("changed fname: "+ person.firstname);

// add a new element to object
person.gender = 'Male';
console.log(person);

// Delete from person obj
delete person.gender;
console.log(person);

//check for gender (a property) in person object returns boolean
console.log('gender' in person);

// print each property in the object one by one

for(let key in person)
{
    console.log(person[key]);

}
