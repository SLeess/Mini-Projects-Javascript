const timer = document.getElementById("timer");

window.onload = updateTime;

setInterval(updateTime, 1000);

function updateTime(){
    const dateNow = new Date();
    let hour = dateNow.getHours().toString().padStart(2, '0') 
                + ":"+ dateNow.getMinutes().toString().padStart(2, '0') 
                + ":" + dateNow.getSeconds().toString().padStart(2, '0');
                
    timer.textContent = hour;
}