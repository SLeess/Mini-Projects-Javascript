/** 
 * CASTINGS 
 */

// string, numbers, booleans conversion


let age = Number(window.prompt("How old are u? "));
age+=1;

alert(`${age}  ${typeof age}`);


let x, y, z;

x = y = z = "pizza";

x = String(x);
y = Number(y);
z = Boolean(z);

alert(`x: ${x} ${typeof x}   y: ${y} ${typeof y}   z: ${z} ${typeof z}`);