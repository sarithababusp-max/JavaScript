//To make in readable way, it makes asynchromous to synchronous
async function display(){
    let promise = new Promise((resolve,reject)=>{
        setTimeout(() => {
            resolve("Done")
        }, 1000);

    })
    let result = await promise;
    console.log(result)
}
display();