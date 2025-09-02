


let isTrue = true;
let isFalse = false;

let isGreater = 5 > 3; // true
let isLess = 5 < 3;    // false

console.log(`Is 5 greater than 3? ${isGreater}`);
console.log(`Is 5 less than 3? ${isLess}`);

let edad = null;
console.log(`Edad is: ${edad}`);

edad = undefined;
console.log(`Edad is now: ${edad}`);    


console.log(`The result is wrong: ${5 / "hola"}`); // NaN 

console.log(typeof(Symbol("id"))); // symbol
console.log(typeof(null)); // object

// ALERT PROMPT Y CONFIRM
// alert("Hello, this is an alert!");

// let edad1 = prompt("Please enter your age:", 10);
// //  el segundo parametro es opcional
// console.log(`You entered: ${edad1}`); //

// let isBoss = confirm("Are you the boss?");
// console.log(`Is boss: ${isBoss}`);

// Conversiones
// string conversion

let value = true;;
console.log(typeof value); // boolean

value = String(value); // now value is "true"
console.log(`El valor de la variable ahora es${typeof value}`); // string

console.log(String(123));

// numeric conversion
let str = "123";
console.log(`El tipo de la variables es : ${typeof str}`); // string

str = Number(str); 
console.log(`El tipo de la variables ahora es : ${typeof str}`); // string


let accessAllowed = age2 > 18 ? true : false;

let age2 = prompt('age?', 18);

let message = (age2 < 3) ? 'Hi, baby!' :
  (age2 < 18) ? 'Hello!' :
  (age2 < 100) ? 'Greetings!' :
  'What an unusual age!';

alert( message );