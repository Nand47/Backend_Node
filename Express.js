// // Reduced code 
// const express = require('express');
// const app = express();
// const port = 4000;
// app.get('/',(req,res)=>{
//     res.send('Hello World');
//     res.send('i am a good man');
// });
// app.listen(port,()=>{
//     console.log(`server is listerning at http://localhost:${port}`);
// });

const express = require('express');
const app = express();
const port = 3000;
app.get('/', (req, res) => {
    res.send('Hello, World!...............');
  });
  const PORT = process.env.PORT 
app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
