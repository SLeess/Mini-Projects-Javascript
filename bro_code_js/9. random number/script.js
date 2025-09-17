//Random number generation

let min;

let max;

const myButton = document.getElementById('myButton');
const myLabel = document.getElementById('myLabel');


myButton.onclick = function(){

    min = Number(document.getElementById('min').value);
    max = Number(document.getElementById('max').value);

    let num = Math.floor(Math.random() * max) + min;
    myLabel.textContent = num;
}