// const buffer = Buffer.alloc(10);
// console.log(buffer);
// //Writing data to the buffer
// buffer.write('Hello','utf-8');
// console.log(buffer);
// // Reading data form buffer
// const data = buffer.toString('utf-8');
// console.log(data);


const buffer1 = Buffer.from('Hello', 'utf-8');
console.log(buffer1);
const buffer2 = Buffer.from('World', 'utf-8');
console.log(buffer2);
const concatenatedBuffer = Buffer.concat([buffer1,buffer2]);
console.log(concatenatedBuffer.toString('utf-8'));

