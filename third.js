const http=require('http');
const fs = require('fs');
http.createServer((res,req)=>{
    if(req.url=="/"){
    fs.readFile('exe.txt',(err,data)=>{
        if(err){
            console.error(err);
            res.end("there is an error");
        }else{
            res.end('afsfa');
        }
    });
}
}).listen(3001);
