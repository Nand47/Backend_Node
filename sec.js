const http = require('http');
const fs  = require('fs');
http.createServer((req,res) =>{
    if(req.url=="/"){
    fs.readFile('download.jpg',(err,data)=>{
       if(err){
            console.log(err);
            res.end("there was some data");
        }else{
            res.end(data);
        }
    } );
}else if(req.url=="/write"){
    const message = "This is the message i want to print"
    fs.writeFile("exe.txt",message,(err)=>{
        if(err){
            console.error(err);
            res.end("Check the terminal for error");
        }else{
            res.end("Write operation was successfullll");
        }
    })
}
  
}).listen(4000);