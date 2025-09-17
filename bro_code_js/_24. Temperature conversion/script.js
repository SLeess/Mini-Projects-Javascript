
const textBox = document.getElementById('textBox');
const conversionList = document.getElementsByName('conversionType');

const conversionFunctions = {
    'toFahrenheit': toFahrenheit,
    'toCelsius': toCelsius
};

const conversionStrings = {
    'toFahrenheit': "°F",
    'toCelsius': "°C"
}

document.getElementById('submitBtn').onclick = function(){
    // in - of
    for(method of conversionList){
        if(method.checked){
            let initialValue = Number(textBox.value);
            let valueConverted = conversionFunctions[method.id](initialValue).toFixed(1);
            document.getElementById('result').textContent = valueConverted + `${conversionStrings[method.id]} Degrees`;
        }
    }
}


function toFahrenheit(value)
{
    return (value * 9/5) + 32;
}
function toCelsius(value)
{
    return (value * 32 - 32) * 5/9;;
}