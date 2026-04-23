/*function parentFunction(name, callback){
    callback();
    console.log("Hey "+ name);
}
function randomFunction(){
    console.log(" Hey i am callback ");
}
 parentFunction(" Random String", randomFunction);
 
 */

 //ash cachesllback

 function parentFunction(name,callback){
    setTimeout(callback,1000);
    console.log("Hey"+name);
 }
 function randomFunction(){
    console.lof("Hey i am callback");

 }
 parentFunction(" Random String", randomFunction);
 

 /*function parentFunction(name,callback){
    setTimeout(callback,1000);
    console.log("Hey"+name);
 }
  function parentFunction(){
    parentFunction("Random String",function(){
        console.log("Hey i am a callback function");
    })
  */

    /*const parentFunction = (name,callback)=>{
        setTimeout(callback,1000);
        console.log("Hey"+name);
     }
     
        parentFunction("Random String",function(){
            console.log("Hey i am a callback function");
        });
        */