/**
 * sort() = method used to sort elements of an array in place.
 *          Sorts elements as strings in lexicographic order, not alphabetical
 * 
 *          lexicographic = (alphabet + numbers + symbols) as strings
 */


let fruits = ['apple', 'orange', 'banana', 'coconut', 'pineapple'];


let numbers = [1, 10, 2, 3, 4 ,5 ,6 ,7, 8]
numbers.sort(function(element, next){
    return element - next;
    // [1, 2, 3, 4, 5, 6, 7, 8, 10]

    // or

    // return next - element;
    // [10, 8, 7, 6, 5, 4, 3, 2, 1]
});

console.log(numbers);



let people = [
    {name: "Leandro", age: 21, gpa: 3.0},
    {name: "Tsadsa", age: 33, gpa: 1.5},
    {name: "dim ima", age: 11, gpa: 2.0},
    {name: "odkodma", age: 56, gpa: 4.0},
];

people.sort((a, b) => a.age - b.age);  //Ordenar por idade de forma crescente em números
people.sort((a, b) => a.name.localeCompare(b.name));  //Ordenar por idade de forma crescente por String