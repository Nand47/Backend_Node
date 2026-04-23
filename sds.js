const http = require('http');
const fs=require('fs');
http.createServer((req,res)=>{
    if(req.url=="/"){
        fs.readFile('Public/form.html',(err,data)=>{
            if(err){
                console.error(err);
                res.end("Check console for the error......");
            }
            res.end(data);
        })
    }else if(res.url=="/save-json"){
        let body="";
        res.on('data',(chunk)=>{
            body=chunk.toString();
        });
        req.on('end',()=>{
            let data=querystring.parse(body);
            let msg=data.data;
            fs.writeFile('exmpl2.txt',msg,(err)=>{
                if(err){
                    console.log(err);
                    res.end("Error while writing, check console");
                }
                    res.end("Data is succefully written");
                })
            })
        }
}).listen(4000);