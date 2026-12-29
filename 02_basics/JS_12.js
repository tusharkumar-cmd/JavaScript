
// arrays
//node 02_basics/JS_12.js

const myArr = [98,776,45,37] // all standard built operation with any JS objects create Shallow copies. Shallow copy: properties share the same reference point(change anywhere = change in OG array)
console.log(myArr[3]);
const str = ["red","blue","green"]
console.log(str[1]);

const arr1 = new Array(1,3,5,4,9,2,8) //another way to declare an array

// Array methods

myArr.push(11) // push: push element into an array(at the last index)
myArr.push(212)
console.log(`push: ` + myArr);
myArr.pop() // pop: removes the last element
console.log(`pop: ` + myArr);

myArr.unshift(1) // adds the given number at the beginning of the array
console.log(`unshift: ` + myArr);
myArr.shift() // removes the first element of an array
console.log(`shift: ` + myArr);

console.log(myArr.includes(37)) //checks whether 37 is present in the array or not
console.log(myArr.indexOf(37) + "\n") // returns the index of 37 if present

const newArr = myArr.join() // gives the output in format of a string 

console.log(myArr); // [ 98, 776, 45, 37, 11 ]
console.log(newArr); // 98,776,45,37,11
console.log(typeof newArr + "\n"); // string

const myArr2 = [0,1,2,3,4,5]
console.log("A: ", myArr2);

const N_arr = myArr2.slice(1,3) // slice: includes 1,2 & does not manipulate OG array
console.log("slice: ", N_arr);
console.log("B:", myArr2);

const N_arr2 = myArr2.splice(1,3) // splice: includes 1,2,3 & manipulates OG array
console.log("splice: ", N_arr2);
console.log("C:", myArr2);




