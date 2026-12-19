
import http from 'node:http';

const createPort = 3000;

const app = http.createServer((req, res) => {//output in browser add this lin epack  "start": "node index.js", 
    res.write("Welcome to Node.js!");
    res.end();
});

app.listen(createPort, () => {//output in file
    console.log(`Server Running on http://localhost:${createPort}`);
});
