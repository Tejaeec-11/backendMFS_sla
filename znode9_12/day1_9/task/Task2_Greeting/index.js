
import http from 'node:http';
import greet from './functions/greet.js';

const createPort = 3000;

const app = http.createServer((req, res) => {
    res.write(greet("tejas"));
    res.end();
});

app.listen(createPort, () => {
    console.log(`Server Running on http://localhost:${createPort}`);
});


//to create task step1
//../../../task> cmd 
// mkdir Task2_Greeting
// cd Task2_Greeting
// npm init -y 
//step 2 change
// "type": "module",
//   "scripts": {
//     "start": "node server.js"