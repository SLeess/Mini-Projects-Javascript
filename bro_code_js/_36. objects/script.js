/**
 * Object = A collection of related properties and/or methods
 *          Can represent real world objects (people, products, places)
 *          object = {key:value,function()}
 */

const person1 = {
    firstName: 'Leandro',
    lastName: 'Freitas',
    age: 21,
    isEmployed: true,
    sayHello: function(){console.log(`Hi!, I'm ${this.firstName}`);},
    sayBye: function(){console.log("Bye!");}
};

const person2 = {
    firstName: 'Pedro',
    lastName: 'Caxias',
    age: 45,
    isEmployed: false,
    sayHello: function(){console.log(`Hi!, I'm ${this.firstName}`);},
    sayBye: function(){console.log("Bye!");}
};

console.log(person1);