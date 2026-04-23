/*const repetedFunction = () => {
    console.log('repeated function executed!');
};
const intervalId = setInterval(repeatedFunction,1000); */

function repetedFunction(){
    console.log('Executing repeted function..');
}
const intervalId = setInterval(repetedFunction,1000);
setTimeout(() => {
    clearInterval(intervalId);
    console.log('Interval stopped.');

},6000);

