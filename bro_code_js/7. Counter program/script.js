const decreaseBtn = document.getElementById('decreaseBtn');
const increaseBtn = document.getElementById('increaseBtn');
const resetBtn = document.getElementById('resetBtn');
const countLabel = document.getElementById('countLabel');
let count = 0;


decreaseBtn.onclick = function(e){
    count--;
    updateHTML();
};
increaseBtn.onclick = function(e){
    count++;
    updateHTML();
};
resetBtn.onclick = function(e){
    count = 0;
    updateHTML();
};

function updateHTML(){
    countLabel.textContent = count;
}
