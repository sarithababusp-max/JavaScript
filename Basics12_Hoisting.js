// Hoisting - variables should be declared properly to access it
class Employee 
{
 Display() 
    {
        let EmpId ="E001";
        console.log("Employee Details: " + EmpId);
     
    }
}
let emp = new Employee();
emp.Display();
