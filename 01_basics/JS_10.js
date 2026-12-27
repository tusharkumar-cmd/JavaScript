
// numbers and mathematics

//---------numbers------------
let score = 100
console.log("\n" + score) // direct output
let bal = new Number(100.8998)
console.log(bal + "\n"); // shows specific datatype of the value initiated 

console.log(bal.toString()) //converted to string
console.log(bal.toString().length + "\n") // gives out length of the string/number(in this case)

console.log(bal.toFixed(2) + "\n") // rounded off 100.8998 to 100.90. It asks how many digits should be there after the decimal

const num = 25.6783
console.log(num.toPrecision(3)) // O/P:25.7; Range(1-21) & returns in string
const num_1 = 125.6783
console.log(num_1.toPrecision(3) + "\n") // O/P:126; notice? it returns the precise number of digits to be returned


const num2 = 1000000
console.log(num2.toLocaleString()); // commas US style
console.log(num2.toLocaleString('en-IN') + "\n"); // commas Indian style

//-------------Mathematics--------------

console.log(Math + "\n") // it is an object type
console.log(Math.abs(-4)); // converts to its absolute value
console.log(Math.round(4.7)); // rounds off a number
console.log(Math.ceil(4.2)); // chooses next interger no matter the decimal value
console.log(Math.floor(4.9)); // chooses next previous no matter the decimal value
console.log(Math.min(4,3,6,8)); // gives min value
console.log(Math.max(4,3,6,8) + "\n");  // gives max value

console.log(Math.random() + "\n"); // gives random values b/w 0-1
 
const min = 1 // dice game
const max = 6

const dice = Math.floor(Math.random() * (max - min + 1)) + min; // test O/P: 1,1,1,2,2,4,6,3,4. Bsically this is a formula to get a range of nubmers like a dice game
console.log(`Dice game: ${dice}`);

