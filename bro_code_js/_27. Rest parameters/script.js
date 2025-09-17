/**
 * rest parameters = (...rest) allow a function work with a variable number of
 *                              arguments by bundling them into an array
 *                              spread = expands an array into seperate elements
 *                              rest = bundles seperate elements into an array
 */

const food1 = "pizza";
const food2 = "hamburguer";
const food3 = "hotdog";
const food4 = "sushi";

function openFridge(...foods){
    console.log(foods);
}

openFridge(food1, food2, food4);
openFridge(food1, food2, food3, food4);