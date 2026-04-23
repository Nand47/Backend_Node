const http = require('http');
const fs = require('fs');
const zlib = require('zlib');
const server = http.createServer((req,res)=>{
    if(req.url=='/'){
        fs.readFile('World.txt',(err,Data)=>{
            if(err){
                console.error(err);
            
    }else{
        res.end('readed');
        return;
    }
    glib .gzib(Data,(error, compresseddata)=>{
        if(err){
            console.error('error occured',err);
            return;
        }
        res.writeHead(2000,{'content-type': 'text/plain','content-Encoading:','gzip'});
    });
});
}
}).listen(3000);