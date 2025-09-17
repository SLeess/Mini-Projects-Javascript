/**
 * spread operator = ... alows an iterable such as an array or string to be
 *                      expanded into seperate elements (unpack the elements)
 */

let numbers = [1, 2, 3, 4, 5];
let numbers2 = [9, 5, 7];
let maximum = Math.max(...numbers);

let combineNumbers = [...numbers, ...numbers2, 15, 19];

console.log(maximum);

let username = "lsen";

let letters = [...username].join('-')