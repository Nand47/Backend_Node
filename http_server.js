const http = require('http');

const port = 4000;

const server = http.createServer((req, res) => {
      res.end('this is server');
    });

    if(req.url=="/"){
    res.send(`Server is running`);
    
            if(err){
        console.error(`not found 404 error`);
 }

};
server.listen(port, () => console.log(`Server is running on http://localhost:${port}`));