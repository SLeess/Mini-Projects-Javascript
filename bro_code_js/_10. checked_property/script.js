// const visaCheck = document.getElementById('check1');
// const mastercardCheck = document.getElementById('check2');
// const paypalCheck = document.getElementById('check3');
const confirmButton = document.getElementById('submitBtn');
const paymentMethod = document.getElementsByName('paymentMethod');

const paymentResult = document.getElementById('paymentResult');
const subResult = document.getElementsByName('subResult');


confirmButton.onclick = function(){
    for(method of paymentMethod){
        if(method.checked){
            paymentResult.textContent = `Método de pagamento escolhido: ${method.nextElementSibling.textContent}`;
            return 0;
        }
    }

    paymentResult.textContent = `Nenhum método de pagamento foi escolhido`;
}