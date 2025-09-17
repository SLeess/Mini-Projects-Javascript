
try {

    console.log(x);
} catch (error) {
    console.error(error);
}
finally{
    // Close files
    // Close connections
    // release resources
}

try {
    const dividend = Number(window.prompt("Enter a dividend: "));
    const divisor = Number(window.prompt("Enter a divisor: "));

    if(divisor == 0)
        throw new Error('U can"t divide by 0');
    if(isNaN(dividend) || isNaN(divisor))
        throw new Error('Numbers must be numeric');

    console.log(dividend/divisor);
} catch (error) {
    console.error(error);
}