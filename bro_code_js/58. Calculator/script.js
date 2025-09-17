const display = document.getElementById("display");
const keys = document.getElementById("keys");

function appendToDisplay(input){
    // console.log(input.srcElement.id);
    display.value += input.srcElement.id;
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}

const buttonsValues = document.querySelectorAll(".btns");

buttonsValues.forEach(el => el.addEventListener("click", appendToDisplay));

document.getElementById("clearBtn").onclick = clearDisplay;

document.getElementById("calculateBtn").onclick = calculate;