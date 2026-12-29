
// string prototype method

const s1 = "Larry"
const s2 = "developer"
console.log(s1[0]);

// console.log(s1 + s2 + " learning javascript"); THIS TYPE OF SYNTAX IS NOT RECOMMENDED ANYMORE

// Instead use backticks (``): it is the modern syntax
console.log(`My name is ${s1} and I am a ${s2}`)
console.log();

 
const s3 = new String("Another way to declare a string") //this is another way to declare a string. It also return a string in a key:value pair
console.log(s3[8]);
console.log(s3.__proto__); // this is a string method
console.log(s3.length);
console.log(s3.toUpperCase()); // always remember to use "parenthesis()" after some specific string method
// here s3's og value will not change as string is a primitive data type
console.log(s3.charAt(10));
console.log(s3.indexOf('d'))
console.log()

let s4 = new String("hard-working")
let s4_1 = s4.substring(0,8) //substring includes starting and exclude the ending point. Substring returns the value b/w starting and ending points
console.log(`substring: ` + s4_1);
console.log();

let s4_2 = s4.slice(-10) // 10 characters from the end
console.log(`slice(-10): ` + s4_2);
let s4_2_1 = s4.slice(10) // exclude 10 characters from the beginning
console.log(`slice(10): ` + s4_2_1);
let s4_3 = s4.slice(-9,-4) // skips 4 characters form the end and goes forward upto 9 characters from the very end
console.log(`slice(-9,-4): ` + s4_3);
console.log();
/* 
Substring and slice are nearly the same
difference 1: slice counts negative numbers from the end of the string. substring treats any negative number as 0.

Difference 2: IF start bigger than end
slice returns an empty string. substring swaps the two numbers for you.
eg: s4.slice(4, 0)   // ""
s4.substring(4, 0)  // "hard"  (treated as substring(0, 4))
*/

let s5 = "            hello there   "
console.log(s5);
console.log(s5.trim()); // trim: removes starting and ending WHITESPACES ONLY
console.log(); 

let s6 = "Vango-Van-Vissing"
console.log(s6.replace('V','M')) // O/P: Mango-Van-Vissing. Replace: replaces an existing element with desired element 
// from the look of it, it seems it only replaces the first element of the whole paragragh 

console.log(s6.includes('Van')) // checks whether the variable contains the particular text or not

let s7 = "one-two-three-four-five"
console.log(s7.split('-')); // O/P: [ 'one', 'two', 'three', 'four', 'five' ]. Split converts to an array. syntax: split('separator')





