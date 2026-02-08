console.log('Happy developing ✨')

// Adding type annotations for strictness
function greet(person:string, date:Date) {
    console.log(`Hello ${person}, today is ${date.toDateString()}!`);
}
greet("Kate", new Date());


"use strict";
function introduce(name, age) {
    console.log("My name is ".concat(name, " and I am ").concat(age, " years old."));
}
introduce("Mary", 29);

