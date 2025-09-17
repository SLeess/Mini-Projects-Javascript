
let timeoutId;

document.getElementById("startBtn").onclick = function(e){
    timeoutId = setTimeout(() => window.alert("hello"), 3000);
};
document.getElementById("clearBtn").onclick = function(e){
    clearTimeout(timeoutId);
};