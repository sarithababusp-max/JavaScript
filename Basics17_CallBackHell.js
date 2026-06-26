// Call Back Hell
function GetUser(CallBack)
{
setTimeout(()=>{console.log ("User Fetched")});
callBack({id:1});

},1000)
function getOrders(userid,callBack)
{
    setTimeOut(()=>console.log("Orders Fetched"));
    callBack([101,102]);
},1000)

function getOrderDetails(orderid,callBack)
{
    setTimeout(()=>{
        console.log("Order details fetched");
        callBack({orderid:orderid,amount:500});
    },1000)
}
function processPayment(order,callBack)
{
    setTimeout(()=>{
        console.log("Payment Processed");
        callBack("Success");
    },1000)
}
GetUser((user)=>{
getOrders(user.id,(orders)=>{getOrderDetails(orders[0], 'orders');

=>{
    processPayment(order,(status))=>
    {
        console.log("payment status :"+status);

    }
}});
}

