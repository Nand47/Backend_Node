// const http = require('http');
// const fs = require('fs');
// http.createServer((req,res)=>{
//     if(req.url == '/'){
//     const readStream = fs.createReadStream('examp.txt');
//     const writeStream = fs.createWriteStream('examp.txt');
//     readStream.on('error',(err)=>{
//         console.error(err);
//         res.end('Having error');
//     });
//  readStream.pipe(writeStream);
//  readStream.on('end',() =>{
//     res.end("File stream successfully");
//  });
// }else{
//     res.end("Sorry, it is not the home page")
// }
// }).listen(3000); 



const http = require("http");
const fs = require("fs");
const server = http.createServer((req,res)=>{
    const url = req.url;
    if(url ==='/'){
        const readableStream = fs.createReadStream("exe.txt",{encoading:'utf-8',highWaterMark:64});
        const writableStream = fs.createWriteStream("eampl2.txt");
        readableStream.on('data',(chunk)=>{
            writableStream.write(chunk);
        
    });
    readableStream.on('error',(err)=>{
        if(err)
        console.log("error");
    return;
    });
    readableStream.on('end',()=>{
        writeableStream.end();
    })
}
});
server.listen(2000);