// Closure : A fn accessing a variable even if the scope has been closed ,this is known as closure
// closure is creaed when a fn is created within another fn
// Access a varaibale from it's outer scope

function greet()
{
    let name ="Saritha";
    function DisplayName()  // Inner fn, Inner scope
        {
            return "Hello " +name ;

        }
        return DisplayName(); // Outer Scope

}
const g =  greet(); // greet has no scope here, but we can access using closure
console.log(g);

