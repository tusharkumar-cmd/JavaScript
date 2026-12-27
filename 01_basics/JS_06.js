
// Comparisions

console.log(2 > 1);
console.log(2 == 1);
console.log(2 != 1);
console.log();

console.log("2" > 1) // true
console.log();

console.log(null > 0); //false
console.log(null == 0); //false
console.log(null >= 0); //true [Reason: equality check "==" & comparision "<, >, <=, >=" works differently]
// relational comparision converts null to a number, treating it as 0 thats why, null >=0 is true and null > 0 is false
console.log();


console.log(undefined > 0); //false
console.log(undefined == 0); //false
console.log(undefined >= 0); //false
console.log();


// "===" strict check: check whether the values as well as data types are equal or not 
console.log("2" === 2) //false
console.log();
