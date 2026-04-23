 /*const multiply = function(a,b){
    return a*b;
};
const product = multiply(4,6);
console.log('Function Expression - product:', product); */



/*const subtract = (a,b) => a-b;
const difference = subtract(8,3);
console.log('Arrow Function = Difference: ', difference);*/


try{
    throw new Error("An error");
}
catch (error){
    console.error(error.message);
    }
finally{
    console.log("Cleanup code");
}