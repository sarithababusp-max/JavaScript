// Encapsulation : combining data into a single unit - hide internal implementayion
class student
{
    #marks; // encapsulated variable # indicates that it is private
    // this can be accessed using get and set methods
    constructor(marks)
    {
        this.#marks=marks;
    }
    getMarks()
    {
        return this.#marks;
    }
    setMarks(marks)
    {
        this.#marks=marks;
    }
    
}
class Saritha extends student
{
constructor(marks)
{
    super(marks);
}
}
let stud = new student(80);
console.log(stud.getMarks());
stud.setMarks(100);
console.log(stud.getMarks());
let s= new Saritha(90);
console.log(s.getMarks());


