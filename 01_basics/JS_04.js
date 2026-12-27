
// Conversion/operation

let score=56
let score1="57abc"


console.log(typeof score)
console.log(typeof(score)) // also works

console.log(typeof score1)

let value=Number(score1)
console.log(typeof value)
console.log(value) // NaN

console.log()

let score2=null
console.log(typeof score2) // object
let value2=Number(score2)
console.log(value2) // 0
console.log(score2);
console.log();


let score3 = true
let value3 = Number(score3) 
console.log(value3); //true=1, false=0
console.log();


let score4 = "hello"
let value4 = Number(score4) 
console.log(value4); //NaN
console.log();


let x1 = 1
let x2 = ""
let x3 = "hello"
let y1 = Boolean(x1)
let y2 = Boolean(x2)
let y3 = Boolean(x3)
console.log(y1); //True
console.log(y2); //False
console.log(y3); //True
console.log();


let s1 = 22
let t1 = String(s1)
console.log(t1);
console.log(typeof t1);


/* VALUES
"33"=33
"33abc=NaN
null=0
1=true, 0=false
""=false
"xyz"=true
*/

