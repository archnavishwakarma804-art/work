let a=5;
let b=a;
   a =10;
   console.log(5);

   let obj1={
     a:1,
     b:2,
   }

   let obj2=obj1;
   //shallow copy
   console.log("use shallow copy")
   console.log(obj2)

   obj2,a=10;
   console.log(obj1,obj2);
   
   const user ={
    name :"Dhulu",
    balance:123,
    address:{
      pincode : 42010,
      city:"kotwar"
    }

  }
  console.log(user);
  console.log(user.address.city);
  
  let obj={
       name:"disha patani",
       age : 34,
       balance:70787988,
       address:"pochanki",
       occupation:"model",
  }
   //type of destructeing
    const {name,age,balance}=obj;
     obj.name="sohan";
     console.log(obj);
    
     //type-02
    // yeha pe ap variable ka name change kr skte h 
    // const {name : full_Name, balance:Acc_bal}=obj;
    //console.log (full_Name, Acc_bal);

    //type 03
    // hm chathte h ki name or age alag nikal lu or baki ek alag obj me rkh dun 
    // const {name,age,...newonj}=obj this 
     
    let userr ={
      n1:"rohit",
      amt :123,
      greet : function(){
        console.log ("hello code")
      },
      meet : function(){
        return 10;
      }
    }