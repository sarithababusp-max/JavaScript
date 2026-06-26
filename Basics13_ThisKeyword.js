class Student
{
constructor(sName,sMarks)
{
    this.sName=sName;
    this.sMarks=sMarks;
}
DisplayDetails()
{
console.log(this.sName);
console.log(this.sMarks);
}
}
let s = new Student ("Saritha",100);
s.DisplayDetails();