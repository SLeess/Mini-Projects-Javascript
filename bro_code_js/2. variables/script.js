let x = 100;

// alert(`voCÊ É ${x}`);


//types of data in js:
/**
 * 1- Number   {25, 10.99, 2.3}
 * 2- Strings  {"Bro", 'Tos', `Test
 * 3- Boolean  {true, false}
 * `}
 */

let email = `bro@gmail.com`;

console.log(`voCÊ É ${x}`);
console.log(typeof x);
console.log(`${email}`);
console.log(true)

let fullName =  email.substring(0,1).toUpperCase() + email.substring(1, 3) + " Test";
console.log(fullName);


document.getElementById('1').textContent = `Seu nome é ${fullName}`;
document.getElementById('2').textContent = 35;
document.getElementById('3').textContent = false;