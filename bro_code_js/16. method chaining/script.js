// Method chaining = calling one method after another in one continuous line of code.



let username = window.prompt('Your user');


let letter = username.trim().charAt(0).toUpperCase();
let extraChars = username.slice(1).toLowerCase();

username = letter + extraChars; 