// Call Back fns
// passing a fn as a parameter to another fn, instead of variable
// and that fn is known as call back fn
function greet(name,CallBack)
{
    console.log("Hello "+ name);
    CallBack();
} 

//after greet fn
function CallMe()
{
    console.log("I am a call back function");

}

greet("Saritha", CallMe);

// Call back hell - passing fn as parameter  multiple times