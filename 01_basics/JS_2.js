
//let const var

const account_id = 1234
let account_email = "leoxyz@gmail.com"
var account_password= "12345"
account_city = "Pune" // acceptable not encouraged

console.log(account_city);
//account_id = 23 
account_email = "iamnot@gmail.com"
account_password= "98765"
account_city = "Kolkata"

let accountState // O/P: Undefined

console.log(account_id);
console.table([account_id, account_email, account_password, account_city, accountState])

/* always use "let" instead of "var", as "var" is associated with block scope {} & funtional scope that 
changes the variable value every single time even if you write the code in another file */

// semicolon (;) is optional in JavaScript.