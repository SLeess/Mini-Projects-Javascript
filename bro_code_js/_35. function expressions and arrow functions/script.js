/**
 * function declaration = define a reusable block of code that performs a specific taks
 */
// function hello(){
//     console.log("helo");
// }

 /* function expressions = a way to define functions as values or variables
 */

const hello = function(){
    console.log('helo');
}
 
hello();


/**
 * Arrow functions = a concise way to write function expressions good for simple functions that
 *                  u use only once (parameters) => some code
 */

setTimeout(() => {
    hello();
}, 3000);

const hells = (name, age) => {
                            console.log(`${name}`);
                            console.log(`U're ${age} years old`);
                        };

hells('dasdas', 15);


const numbers= [1,2,3,4,5,6];
// console.log(numbers.map((element) => {return Math.pow(element, 2);}));
// console.log('numeros: '+ numbers.map((element) => Math.pow(element, 2)));
console.log('numeros: '+ numbers.filter((element) => element % 2 === 0));