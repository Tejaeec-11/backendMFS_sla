
import http from 'node:http';
import add from './functions/math.js';


const createPort = 3000;
console.log(add(5,5));

const app = http.createServer((req, res) => {
    res.write(String(add(10, 5)));
    res.end();
});

app.listen(createPort, () => {
    console.log(`Server Running on http://localhost:${createPort}`);
});
//output in both browser ,fileCMD