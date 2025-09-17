async function tarefa1(){
    return new Promise(function(resolve, reject){
        setTimeout(function(){
            const tarefaRealizada = true;

            if(tarefaRealizada){
                resolve("tarefa 1 feita");
            } else{
                reject("A tarefa não foi realizada");
            }

        }, 3500);
    });
}
async function tarefa2(){
    return new Promise(function(resolve, reject){
        setTimeout(function(){
            resolve("tarefa 2 feita");
        }, 2500);
    });
}
async function tarefa3(){
    return new Promise(function(resolve, reject){
        setTimeout(function(){
            resolve("tarefa 3 feita");
        }, 5500);
    });
}


// tarefa1().then(function(value){
//         console.log(value);
//         return tarefa2();
//     }).then((value) => {
//         console.log(value);
//         return tarefa3();
//     }).then(function(value){
//         console.log(value);
//     }).catch(function(error){console.error(error);});

async function realizarTarefas() {
    const tarefa1Result = await tarefa1();
    const tarefa2Result = await tarefa2();
    const tarefa3Result = await tarefa2();

    const {tarefa1Feit, tarefa2Feit, tarefa3Feit} = await (tarefa1(), tarefa2(), tarefa3());
}

async function teste() {
    const resultados = await Promise.all([
        tarefa1(), 
        tarefa2(), 
        tarefa3()
    ]);
    return resultados;
}
// console.log(teste());
teste().then(function(result){
    // // console.log(...result);
    // const [firstColor, secondColor, thirdColor] = result;
    // console.log(firstColor, secondColor, thirdColor);
});