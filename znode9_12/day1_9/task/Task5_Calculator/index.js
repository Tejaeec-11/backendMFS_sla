
import http from 'node:http';
import { multiply, subtract } from './functions/calculator.js';

const createPort = 3000;

const app = http.createServer((req, res) => {
    res.write(`Multiplication = ${multiply(8, 3)}, Subtraction = ${subtract(8, 3)}`);
    res.end();
});

app.listen(createPort, () => {
    console.log(`Server Running on http://localhost:${createPort}`);
});

// Final project summary
// Project	Main file	Function file	Export type
// Task 1	server.js	—	No export
// Task 2	server.js	greet.js	Default
// Task 3	server.js	math.js	Default
// Task 4	server.js	number.js	Default
// Task 5	server.js	calculator.js	Named

// Important: All projects use port 3000. Stop the previous server using Ctrl + C before starting another project.