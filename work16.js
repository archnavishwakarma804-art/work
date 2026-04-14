 //Rest Operator 
 
 let student = {
    name:"rahul",
    age :22,
    city :"ranchi"

 };
 const{ name,...rest} = student;

 console.log(name);
 console.log(rest);