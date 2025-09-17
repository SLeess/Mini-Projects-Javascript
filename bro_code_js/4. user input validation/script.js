let username;

// username = window.prompt("Qual é seu nome de usuário? ");

// console.log(`${username}`);



document.getElementById('mySubmit').onclick = function (){
    username = document.getElementById('myText').value;
    document.getElementById('myH1').textContent = `Nome de usuário informado: ${username}`;
};


///////