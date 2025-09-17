/**
 * nested Objects = Objects inside of other Objects.
 *                  Allows you to represent more complex data structures
 *                  Child Object is enclosed by a Parent Object
 * 
 *                  Person{Address{}, ContactInfo{}}
 *                  ShoppingCart{Keyboard{}, Mouse{}, Monitor{}}
 * 
 */


const person = {
    fullName: "Leanw Essi",
    age: 21,
    isStudent: true,
    hobbies: ['drawn', 'cooking', 'programming', 'drive'],
    address: {
        street: "Rua Carvalho",
        city: "Montes Claros",
        number: 1301,
        country: "Brazl",
    }
}

class Address{
    constructor(street, city, country){
        this.street = street;
        this.city = city;
        this.country = country;
    }
}

class Person{
    // name = "teste";
    
    constructor(name, age, ...address){
        console.log(address);
        this.name = name;
        this.age = age;
        this.address = new Address(...address);
    }

    set name(name){
        this._name = name;
    }

    get name(){
        return this._name;
    }
}

const person1 = new Person("Leandro Durães", 21, "Rua Carvalho", "Montes Claros", "Brazil");
console.log(person1.name);