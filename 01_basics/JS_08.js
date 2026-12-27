
// stack and heap memory

/* Stack memory is used in Primitive data types: you get a copy of your code
   Heap memory is used in non primitive data types: you get a reference of your code
*/

let x1 =  "India"
let x2 = x1
console.log(x2);
x2 = "France" // x2 assignment overriden
console.log(x2);
console.log(x1); // og value doesnt changes
x1 = "Russia"
console.log(x1); // og value overriden
console.log();

let user1 = {
    name: "Raman",
    email: "raman123@gmail.com"
}

let user2 = user1
console.log(user2)
user2.name = "Shyam" // changes are made wrt reference i.e, original value
console.log(user1.name); //Shyam
console.log(user2.name); //Shyam 
//If we change user2.name="Shyam" hence it changes the whole reference and if user2 is connected to user1 then user1 values will also be affected 