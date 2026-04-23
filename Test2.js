const http = require('http');
const fs = require('fs');
http.createServer((req,res)=>{
    if(req.url=='/'){
        readStream = fs.createReadStream('exe.txt',{highWaterMark:8});
        writeStream = fs.createWriteStream('exampl2.txt');
        readStream.pipe(writeStream);
       // res.end('osmmmmmmmmmm');
    }
}).listen(3000);