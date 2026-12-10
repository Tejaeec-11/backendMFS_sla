
import http from 'node:http';
import checkEvenOdd from './functions/number.js';

const createPort = 3000;

const app = http.createServer((req, res) => {
    res.write(checkEvenOdd(7));
    res.end();
});

app.listen(createPort, () => {
    console.log(`Server Running on http://localhost:${createPort}`);
});
