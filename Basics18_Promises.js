// Promises - then , catch , finally, this is an object returned by a fn
// promise - an object that  holds asyc operation execution success or failure
// promises avoid call back hell
// promise has 2 parameters
// Promise syntax is 
 const promise =  new Promise((resolve,reject)=>
{
    let success = true;
    if(success)
    {
        resolve("Operation Succesfull");
    }
        else
        {
         reject("Operation Failed");
        }
    }
);
console.log(promise);

// Then and catch

const myPromise = new Promise((resolve,reject)=>{
    let success = true;
if (success)
    {resolve("Data Loaded Succesfully")}
else{
    reject("Error loading Data");
}
}
);
myPromise.then(result=>console.log(result))
.catch(error=>console.log(error));
