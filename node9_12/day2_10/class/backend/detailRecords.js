// 2 file created
import path from 'path'
import fs from 'fs'
//process env
import os from 'os'

const filePath = path.join("node","notes")

const obj = {sysos:os.platform(),arc:os.arch(),host:os.hostname}
console.log(obj);

// fs.mkdir(filePath,{recursive:true},()=>{
//     console.log("Folder created");
// })

const change = JSON.stringify(obj)
console.log('change',change);

fs.writeFile(`${filePath}/details.txt`,change,{flag:"wx"},()=>{
    console.log('File created');
})

// fs.readFile("details.txt","utf-8",(_,readfile)=>{
//    console.log(readfile);
// })