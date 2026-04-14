// //1 Create an object for student details.
    const student ={
         name : "rohit",
         rollno :432,
         greade : "a",
         class : 12,
      
    };
        console.log(student);

  //2 Access and display Object properties
     const obj={
        name:"suraj singh",
        age :21,
        class:"12th"
      } 
     console.log(obj.name);
     console.log(obj.age);
     console.log(obj.class);

  // 3 add a new property form and object.
      const stud ={
          Firstname:"Suraj",
          Lastname:"Singh",
           age:21,
      };
      stud.class=12;
      console.log(stud);

    // 4 Delete a property from an object . 
        const person ={
          Firstname:"Suraj",
          Lastname:"Singh",
          age:21,
     };
       delete person.age;
       console.log(person);

     //5 Iterarate through object properties.
      const per ={
          Firstname:"Suraj",
          Lastname:"Singh",
          age:21,
     };
         let text="";
         for(let v in per){

         text = per[v] + " ";

         console.log(text);
   
    }
    //6 Create an constructor of a car with properties 
     function car (brand,model,color,){
        this.brand=brand;
        this.color=color;
        this.model=model;
         this.description = function() {
        return this.brand+ " " + this.model
  
         };
     }
      let car1 = new car ("kia","carnival","Midnight black");
      
         console.log(car1.brand);
         console.log(car1.model);
         console.log(car1.color);
         console.log(car1.description());

    //7add a new property(year) in above consturctor using prototype.  
     car.prototype.year = 2024;
     console.log(car1.year);
     
    // 8 Create a student object with properties firstname and lastname.Add a getter called fullname tha returns the students fullname (first name + space + last name).Add a setter for fullname that accepts a string (e.g."Alice smith") and splits it into firstname and last name
    
      const students={
         firstName:"suraj",
         lastName:"kumar",

         get fullname(){
            this.firstName+""+this.lastName;

         },
         set fullname(name){
            const parts = name.spit(" ");
            this.firstName=parts[0];
            this.lastName=parts[1];
         }
      };
      students.fullname="Alice smith";
      console.log(students.fullname)
      console.log(person.firstName); 
      console.log(person.lastName); 

//       const person = {
//   firstName: "John",
//   lastName: "Doe",

//   // Getter to get the full name
//   get fullName() {
//     return `${this.firstName} ${this.lastName}`;
//   },

//   // Setter to update first and last names
//   set fullName(name) {
//     const parts = name.split(" ");
//     this.firstName = parts[0];
//     this.lastName = parts[1];
//   }
// };

// console.log(person.fullName); // Output: John Doe (getter is called)

// person.fullName = "Jane Smith"; // Setter is called
// console.log(person.firstName); // Output: Jane
// console.log(person.lastName); // Output: Smith
