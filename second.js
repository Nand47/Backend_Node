const http = require('http');
const fs  = require('fs');
http.createServer((req,res) =>{
    if(req.url=="/"){
    fs.readFile('index.html',(err,data)=>{
       if(err){
            console.log(err);
            res.end("there was some data");
        }else{
            res.end(data);
        }
    } );
}
    // if(req,url =="/"){
    //     res.end("You are on home route");
    // }else if(req.url =="serch"){
    //     res.end("You are on serrch route");
    // }
// res,write("Helloo");
// res.end("world");
}).listen(2000);