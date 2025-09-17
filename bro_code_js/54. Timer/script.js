const timer = document.getElementById("timer");


let time = new Date();
let timerInterval;
let isRunning = false;

document.getElementById("startBtn").onclick = function(){
    console.log(time.toString());

    if(!isRunning){
        timerInterval = setInterval(update, 10);
        isRunning = true;
    }
};
document.getElementById("stopBtn").onclick = function(){
    if(isRunning){
        clearInterval(timerInterval);
        isRunning = false;
    }
};
document.getElementById("resetBtn").onclick = function(){
    time = new Date();
    timer.textContent = "00:00:00:00";
    clearInterval(timerInterval);
    isRunning = false;
};


function contar(){
    time.setMilliseconds(time.getMilliseconds() + 1);
    // console.log(time.getMilliseconds());
    timer.textContent = 
        time.getHours().toString().padStart(2, "0") + ":" +
        time.getMinutes().toString().padStart(2, "0") + ":" +
        time.getSeconds().toString().padStart(2, "0") + ":" +
        (time.getMilliseconds() / 10).toFixed(0).toString().padStart(2, "0")
        ;
}


function update(){
    const currentTime = Date.now();
    tempoDecorrido = currentTime - time;

    let hours = Math.floor(tempoDecorrido / (1000 * 60 * 60));
    let minutes = Math.floor(tempoDecorrido / (1000 * 60) % 60);
    let seconds = Math.floor(tempoDecorrido / 1000 % 60);
    let milliseconds = Math.floor(tempoDecorrido % 1000 / 10);

    timer.textContent = 
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") 
        // + ":" +
        // String(milliseconds).padStart(2, "0")
        ;
}