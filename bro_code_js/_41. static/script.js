/**
 * Static = Keyword that defines properties or methods that belongs to a class itself
 *          rather than the objects created from that class
 *          (class owns anything static, not the objects)
 */

class MathUtil{
    static PI = 3.1415;

    static getDiameter(radius){
        return radius * 2;
    }

    static getCircumference(radius){
        return 2 * this.PI * radius;
    }
}

const math1Util = new MathUtil();

console.log(MathUtil.PI);
console.log(MathUtil.getDiameter(10));
console.log(MathUtil.getCircumference(10));

console.log(math1Util.PI); /*Não funciona*/


/**
 * inheritance = allows a new class to inherit properties and methods
 *               from an existing class (parent -> child)
 *              help with code reusability
 */


class Animal{
    alive = true;

    eat(){
        console.log(`this ${this.name} is eating`);
    }
}

class Rabbit extends Animal{
    name = "rabbit";
}

class Fish extends Animal{
    name = "fish";
}

const rabbit = new Rabbit();
const fish = new Fish();

rabit.alive = false;


/**
 * super = keyword is used in classes to call the constructor or
 *          access the properties and methods of a parent (superClass)
 *          this = this object
 *          super = the parent
 */



/**
 * getter = special method that makes a property readable
 * setter = special method that makes a property wtriteable
 * 
 */

class Rectangle{
    constructor(width, height){
        this.width = width;
        this.height = height;
    }

    set width(width){
        if(width > 0){
            this._width = width;
        }
        else{
            console.error("Width must be a positive number");
        }
    }
    set height(height){
        if(height > 0){
            this._height = height;
        }
        else{
            console.error("Height must be a positive number");
        }
    }

    get width(){return this._width;}

    get height(){return this._height;}

    get area(){return this._width * this._height;}
}


const rectangle = new Rectangle(3, 4);

rectangle.height = 1000;
rectangle.width = 400;



class Person{
    constructor(firstName, lastName, age){
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
    }

    set firstName(firstName){
        if(typeof firstName === 'string' && firstName.length > 0){
            this._firstName = firstName;
        } else{
            console.error("First name must be a non-empty string");
        }
    }
    set lastName(lastName){
        if(typeof lastName === 'string' && lastName.length > 0){
            this._lastName = lastName;
        } else{
            console.error("Last name must be a non-empty string");
        }
    }

    set age(age){
        if(typeof age === 'number' && age >= 0){
            this._age = age;
        } else{
            console.error("Invalid age");
        }
    }

    get firstName(){return this._firstName;}
    get lastName(){return this._lastName;}
    get fullName(){return this._firstName + " " + this._lastName;}
    get age(){return this._age;}
}