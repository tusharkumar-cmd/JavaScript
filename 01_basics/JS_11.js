
// date and time

let myDate =  new Date()
console.log("\n" + myDate + "\n");
console.log(`ToString: ` + myDate.toString());
console.log(`toISOString: ` + myDate.toISOString());
console.log(`Date String: ` + myDate.toDateString());
console.log(`toJSON: ` + myDate.toJSON());
console.log(`Locale date string: ` + myDate.toLocaleDateString());
console.log(`Locale string: ` + myDate.toLocaleString());
console.log(typeof myDate + "\n") //object

let date1 = new Date(2026, 11, 28) // O/P: Mon Dec 28 2026. Synatax: (year, month, date); months starts from zero
console.log(date1.toDateString() + "\n");
let date2 = new Date(2026, 11, 28, 16, 12) // O/P: 12/28/2026, 4:12:00 PM. (year, month, date, hour, minute)
console.log(date2.toLocaleString() + "\n");
let date3 = new Date("2026-12-28") // format: YYYY/MM/DD. notice? here January starts from 1 but in the above egs January starts from 0(represented in array) 
console.log(date3.toLocaleDateString() + "\n");
let date4 = new Date("12-28-2026") // other format MM/DD/YYYY also fits perfectly
console.log(`other format: MM/DD/YYYY ` + date4.toLocaleString() + "\n");


let myTimeStamp = Date.now() //OR new Date.now(); both works
console.log(`Date.now: ` + myTimeStamp); // O/P: 1798455322684(in ms)

console.log(date3.getTime()) // duration in millisecond when "date3" was created
console.log(Math.floor(Date.now()/1000) + "\n"); // to convert ms to sec

let newDate = new Date()
console.log(`getDay: ` + newDate.getDay()); // 1 for monday
console.log(`getMonth: ` + newDate.getMonth()); // 11 for december(Jan starts from 0)
console.log(`getHours: ` + newDate.getHours() + "\n");

// we can define objects inside "toLocaleString" and customize. Hit CTRL+SPACE to explore 
console.log(newDate.toLocaleString('default',{
    weekday: "long",
    day: "numeric",
    era: "narrow",
    month: "numeric",
    hour: "numeric"
    
}))

