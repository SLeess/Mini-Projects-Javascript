//**
// Closure = A function defined inside of another function,
//           the inner function has access to the variables
//           and scope of the outer function.
//           Allow for private variables and state maintenance
//           Used frequently in JS frameworks: React, Vue, Angular
// 
// 
// 
// */


function outer(){
    
    let message = 'hello';
    return (test) => {
        console.log(message);
        return (test) => {
            console.log(test);
        };
    }
}

// outer()("tesda")('adada');


function createCounter(){

    let count = 0;
    function increment(){
        count++;
        console.log(`Increment: ${count}`)
    }

    return {increment};
}

const counter = createCounter();

counter.increment();
counter.increment();

function createGame()
{
    let score = 0;
    function increaseScore(points){
        score+=points;
        console.log(`+${points} pts`);
    }
    function decreaseScore(points){
        score-=points;
        console.log(`-${points} pts`);
    }

    const getScore = () => score;

    return {increaseScore, decreaseScore, getScore};
}

const game = createGame();

game.increaseScore(3);
game.decreaseScore(2);
game.increaseScore(5);

console.log(game.getScore());