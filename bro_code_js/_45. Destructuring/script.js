let a = 1;
let b = 2;

[a, b] = [b, a];




// swap 2 elements in an array

const colors = ["red", "green", "blue", "black", "white"];

[colors[0], colors[4]] = [colors[4], colors[0]];

console.log(colors);

//swap 3 assign array elements to variables

const [firstColor, secondColor, thirdColor] = colors;

console.log(firstColor);
console.log(secondColor);
console.log(thirdColor);


// SWAP 4 - EXTRACT VALUES FROM OBJECTS

const person1 = {
    firstName: "Spongebob",
    lastName: "SquarePants",
    age: 34,
    job: "Engeneer",
};
const person2 = {
    firstName: "Tewst",
    lastName: "Person",
    age: 22,
};

const {firstName, lastName, age, job} = person1;
const {firstName2, lastName2, age2, job2="Unemployed"} = person2;


function displayPerson({firstName, lastName, age, job="Unemployed"}){
    console.log(`Name: ${firstName} ${lastName}`);
    console.log(`Age: ${age}`);
    console.log(`Job: ${job}`);
}

displayPerson(person1);