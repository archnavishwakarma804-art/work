//op
console.log(6*3+18/6-9); //12
console.log((6 * (3 + 18)) / 6 - 9); //12
//divide multiple left to right
//add sub left to right
//---------------------------------: Brackets, Orders (powers/roots), Division, Multiplication, Addition, and Subtraction.
//moduulous give reminder
console.log(20 % 3);

// ++ increment op -- decrement op
// sum++ post increment op sum-- post decrement op
// ++sum pre increment op --sum pre decrement op

//   ++ post inc , a-- post decrement
console.log("________________pre and post_____________")
// let q=5;
// console.log(q++);
// let q1=5;
// console.log(q1--);
// let q2=5;
// console.log(++q2);
// let q3=5;
// console.log(--q3);

let qt=5;
qt++;
console.log(qt);


// let cd=0++;
// console.log(cd);//this is error

let aA = 5;
let bB = aA++;
let c = ++aA;
console.log(aA, bB, c); //7 5 7

//assignment op
let Y = 20;
Y += 20;
console.log(Y); //40
Y /= 10;
console.log(Y);






//Operators are for Mathematical and Logical Computations
//-----------------01. Assignment op---------------------

// Assign the value 5 to x
let x = 5;
// Assign the value 2 to y
let y = 2;
// Assign the value x + y to z:
 let z = x + y;  //7ans

//-------------02 coomparision op  it gives true and false value-----------------------
//number to number

let a = 1;
let a1 = 2;
console.log(a == a1); //false
//== both are equal

//< less than, > grater than
console.log(7>10);
console.log(7<10);
//<= less than equal to , >= grater than equal to

let num = 10;
let str = "20";
console.log(num == str); //false
//type convert hoga string to number
console.log(num === str); //false

//=== type check , then convert the value in same datatype
let a2 = 10;
let str1 = 10;
console.log(a2 === str1);

//null == undefined //true   :-note null ko undefined ke alawa kise or se comparision krne pe true dega
// 1. Loose Equality: Returns true because of Type Coercion.(pressure)
// JavaScript treats both as "empty" values, so they match loosely.

//null === undefned //false  :-reason null type object hai  or undefined ka undefined
/* 
   2. Strict Equality: Returns false because the Types are different.
   typeof null      => "object"
   typeof undefined => "undefined"
*/

//null only be equivalent to undefined ==
console.log(null == 0); //false  null 0 ke == nhi ho skta
console.log(null < 0); //false  //because aha null convert ho rha hai 0 then check 0 < 0
console.log(null <= 0); //true  //  0 == o hai esliye true
console.log(null >= 0); //true

console.log("______________undefined________________________");
//undefined comparision
console.log(undefined == 0); //false
console.log(undefined < 0); //false
console.log(undefined > 0); //false
console.log(undefined <= 0); //false
console.log(undefined >= 0); //false

console.log("________________nan______________________");
console.log(NaN == NaN); //false  :-non not contain any value

let na = "rohit";
console.log(Number(na)); //NaN

let abc1 = 123;
let abc2 = "123";
let abc3 = 123;
console.log((abc1 == abc2) == abc3); //false

console.log("_________________Re-search____________________");
console.log(undefined != null); //false

//-----------03  Logical op-----------------
let age = 18;
let money = 420;
console.log(age < 18 && money > 200); //false
console.log(age > 10 || money > 200); //true
console.log(!(age > 10)); //false

console.log("________________Bitwise op______________________");

console.log(4 & 5); //4 4 convert 100 abd 5 convert 101 then add 100 and convert then come 4
console.log(11 & 14); //10
console.log(11 | 14); //15
console.log(5 ^ 7); //2  // XOR  5 ka 101 and 7 ka 111 then add come 010 then convert and come 2
console.log(5 << 3); //40 //left shift 5 mult by 2 power 3
 
console.log(20 >> 2); //5

console.log(6==="hi");
