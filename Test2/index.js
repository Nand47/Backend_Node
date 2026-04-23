// const express = require('express');
// const fs = require('fs');
// const app = express();

// app.get('/form', (req,res)=>{
//     fs.readFile('ind.html', 'utf-8',(err, data)=>{
//         if(err){
//             console.log(err);
//             return res.status(500).send('error reading file');
//         }
//         res.send(data);
//     });
// });

// app.get('/submit',(req, res)=>{ 
//     const userid = req.query.name;
//     const password = req.query.password;

//     fs.writeFile('data.txt', `Name: ${userid}, Email: ${password}\n`, err=>{
//         if(err){
//             console.error('Error saving data to file', err);
//             return res.status(500).send('Error saving data');
//         }
//         res.end('Data saved successfully');
//     });
// });
// app.listen(4000, ()=>{
//     console.log('Server is running on port 4000');
// });
    


application.get('/',(req,res)=>{
    res.send('welcome to the public route');
});

app.get('/login',(req,res)=>{
    fs.readfile(__dirname+'/')
} 