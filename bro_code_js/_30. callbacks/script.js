/**
 * Callback = a function that is passed as an argument to another function.
 *              use to handle asynchronous operations:
 *              1. reading a file
 *              2. network request
 *              3. interactiong with databases
 * 
 *              "Hey, when u're done, call this next"
 * 
 * 
 */

hell(goodbye);

function hell(Callback){
    setTimeout(
        function(){
            console.log('helo');
        }, 3000
    );
    Callback();
}
function goodbye(){
    console.log('goodbye');
}


sum(displayConsole, 1, 2);

function sum(callback, x, y){
    callback(x+y);
}
function displayConsole(request){
    console.log(request);
}