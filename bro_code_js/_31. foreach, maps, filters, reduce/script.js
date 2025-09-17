/**
 * forEach() = method used to iterate over the elements of an array
 *              and apply a specified function (callback)
 *              to each element.
 * 
 *          array.forEach(callback)
 */


let numbers = [1, 2, 3, 4, 5];

// numbers.forEach(double);
// numbers.forEach(display);

function display(element) {
    console.log(element);
}


function double(element, index, array) {
    array[index] = element * 2;
}

function square(element, index, array) {
    array[index] = Math.pow(element);
}

let fruits = ['apple', 'banana', 'orange', 'coconut'];

// fruits.forEach(function(element, array, index){
//     console.log(element);
// });


/**
 * .map() = accepts a callback and applies that function to each
 *          element of an array, then return a new array
 * 
 */


numbers = numbers.map(function (element) {
    return element * 5;
});
// numbers = numbers.map(fn(element) => element*5);
console.log(...numbers);

const dates = ['2024-1-10', '2025-2-20', '2026-3-30'];
console.log(dates.map(function (element) {
    const parts = element.split('-');
    return `${parts[1]}/${parts[2]}/${parts[0]}`
}))


/**
 * .filter() = creates a new array by filtering out elements
 */

let numberes = [1, 2, 3, 4, 5, 6, 7];

console.log(numberes.filter(function (element) {
    return element % 2 === 0;
}))


/**
 * .reduce() = recude the elements of an array to a single value
 * 
 */

const prices = [5, 30, 10, 25, 15, 20];

const total = prices.reduce(function (previous, next) {
    return previous + next;
});

function getMax(accumulator, element) {
    // return Math.min(accumulator, element);
    return Math.max(accumulator, element);
}

console.log(total);