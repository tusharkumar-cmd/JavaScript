
// more on data types

/* data are generally categorized into two parts: store and access, close to "call by value" & "call by reference" */

/*
PRIMITIVE DATATYPE: call by value(copies from original data & changes are also performed inside the copies)
1. String
2. Number
3. Boolean
4. Null
5. Undefined
6. Symbol: to assign a variable with a unique value
7. BigInt

NON-PRIMITIVE DATATYPE(Reference type): call by refernce(can allocate reference directly inside the memory)
1. Arrays
2. Objects
3. Functions

JAVASCRIPT IS A DYNAMIC LANGUAGE: several key behaviours happens at runtime(when the code is executing) rather than compile time
*/
console.log();

// Declaring symbol
const id1 = Symbol("123")    // return type is also a datatype i.e, symbol 
const id2 = Symbol("123")
console.log(id1 == id2); // false; as both are treated a unique values
console.log(id1);
console.log();

//BigInt
const Big = 736478637466346n // add "n" at last to make it BigInt automatically
console.log(Big);
console.log( typeof Big);
console.log();

//typeof undefined, null
let a = undefined
console.log(a); //undefined
let b = null
console.log(b); //object/null
console.log();

//Arrays, objects, functons
const arr = ["apple", "banana", "mango"]
console.log(arr);

let obj= {
    name: "Tushar",
    age: 18,
}
console.log(obj);

const f1 = function(){
    console.log("Hello world");
}
console.log(f1); // object function
console.log()
