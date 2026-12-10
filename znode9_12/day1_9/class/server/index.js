// //task 1 = set server and see in cmdcomplier and paste in browser link this is old node recent create server in express
// import https from 'https'
// const createPort = 2000
// const app = https.createServer()

// app.listen(createPort,()=>{
//     console.log(`Server Running on http://localhost:${createPort}`);
// })

//task2 import export = 1.export default ,2.n no of named export 
import https from 'https'
import sum, { looing, muilty } from './control/sum.js';//import sum from './server/control/sum' Error [ERR_MODULE_NOT_FOUND]: Cannot find module 'D:\backend10_14\znode9_12\day1_9\class\server\control\sum' imported from D:\backend10_14\znode9_12\day1_9\class\index.jsDid you mean to import "./server/control/sum.js"?

const createPort = 2000
const app = https.createServer()

console.log(sum(10,10));
console.log(muilty(5,5));
console.log(looing(1,2,3,4,5,6,7,8,9,0));

app.listen(createPort,()=>{
    console.log(`Server Running on http://localhost:${createPort}`);
})
