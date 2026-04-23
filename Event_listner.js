// const EventEmitter = require('events');
// const myEmitter = new EventEmitter();
// myEmitter.on('firstevent',(args1, args2)=>{
//     console.log('Event occured with argument', args1, args2);
// });
// myEmitter.once('firstevent',(args1, args2)=>{
//     console.log('This listener will be executed only oce.', args1, args2);
 
// })
// myEmitter.emit('firstevent','Hello','hi');
// myEmitter.emit('firstevent','Hiii','hi');
// myEmitter.emit('firstevent','Hiii','hello');


const EventEmitter = require('events');
const myEmitter = new EventEmitter();
const eventHandler = (arg1, arg2)=>{
    console.log('Event occured with argument', arg1, arg2);
    myEmitter.on('firstevent',eventHandler);
    for(var i = 0; i<5; i++){
        if(i == 2){
            myEmitter.removeListener('firstevent',eventHandler);
        }
        myEmitter('firstevent','hello','hii');
    }


}