// const fs = require('fs');
// const readableStream = fs.createReadStream('exe.txt',{encoding: 'utf-8',highWaterMark: 64});
// readableStream.on('data',(chunk)=>{
//     console.log('Received chunk of data:');
//     console.log(chunk);

// });
// readableStream.on('end',()=>{
//     console.log('Finished reading data form file');
// });
// readableStream.on('error',(err)=>{
//     console.log('Error reading data: ',err);
// })


const fs = require('fs');
// Create a writable stream to write data to a file 
const writableStream = fs.createWriteStream('exe.txt');
// data to be written 
const data = ['Hello,world\n', 'This is a test.\n'];
// Write data in chunk
data.forEach(chunk => {
    writableStream.write(chunk);
});
// End the writable stream to indicate that no more data will be written
writableStream.end(); 