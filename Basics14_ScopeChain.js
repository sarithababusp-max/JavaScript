// Scope Chain : accessability of a variable
// Outer, inner and global scope
let name = "Saritha";  //Global Scope
function DisplayMarks()
{
    let marks= 90;
    function Show()// Inner Fn
    {
        let age = 15; // Inner Scope
        console.log("Student Name :"+ name); // global scope
        console.log("Student Age :"+ age); 
        console.log("Student Marks :" + marks); // outer scope
 }
Show();  //function call to execute the fn
}
DisplayMarks(); //Run or call the function to exute