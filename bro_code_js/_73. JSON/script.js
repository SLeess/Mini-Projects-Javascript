fetch("person.json")
    .then(response => response.json())
    .then(persons => persons.forEach(element => {
        console.log(element.age);
    }))
    .catch(error => console.error(error))
    ;